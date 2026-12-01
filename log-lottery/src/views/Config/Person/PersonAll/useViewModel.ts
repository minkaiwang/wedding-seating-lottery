import type { Ref } from 'vue'
import type { IPersonConfig } from '@/types/storeType'
import { storeToRefs } from 'pinia'
import { v4 as uuidv4 } from 'uuid'
import { inject, ref, toRaw } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toast-notification'
import * as XLSX from 'xlsx'
import { loadingKey } from '@/components/Loading'
import i18n from '@/locales/i18n'
import useStore from '@/store'
import { addOtherInfo } from '@/utils'
import { readFileBinary, readLocalFileAsArraybuffer } from '@/utils/file'
import { clearSyncExclusions } from '@/utils/seatingSyncExclusions'
import { tableColumns } from './columns'
import ImportExcelWorker from './importExcel.worker?worker'

type IBasePersonConfig = Pick<IPersonConfig, 'uid' | 'name' | 'department' | 'identity' | 'avatar'>

export function useViewModel({ exportInputFileRef }: { exportInputFileRef: Ref<HTMLInputElement> }) {
    const { t } = useI18n()
    const baseUrl = import.meta.env.BASE_URL.replace('./', '/')
    const toast = useToast()
    const worker: Worker | null = new ImportExcelWorker()
    const loading = inject(loadingKey)
    const personConfig = useStore().personConfig
    const { getAllPersonList: allPersonList, getAlreadyPersonList: alreadyPersonList } = storeToRefs(personConfig)
    const tableColumnList = tableColumns({ handleDeletePerson: delPersonItem })
    const addPersonModalVisible = ref(false)
    const singlePersonData = ref<IBasePersonConfig>({
        uid: '',
        name: '',
        department: '',
        avatar: '',
        identity: '',
    })
    async function getExcelTemplateContent() {
        const locale = i18n.global.locale.value
        if (locale === 'zhCn') {
            const templateData = await readLocalFileAsArraybuffer(`${baseUrl}人口登记表-zhCn.xlsx`)
            return templateData
        }
        else {
            const templateData = await readLocalFileAsArraybuffer(`${baseUrl}personListTemplate-en.xlsx`)
            return templateData
        }
    }
    /// 向worker发送消息
    function sendWorkerMessage(message: any) {
        if (worker) {
            worker.postMessage(message)
        }
    }
    /// 开始导入
    async function startWorker(data: string) {
        loading?.show()
        let templateData: ArrayBuffer | null = null
        try {
            templateData = await getExcelTemplateContent()
        }
        catch {
            // Worker will fall back to built-in template headers if template file fails to load.
            templateData = null
        }
        sendWorkerMessage({ type: 'start', data, templateData })
    }
    /**
     * 获取用户数据
     */
    async function handleFileChange(e: Event) {
        const files = (e.target as HTMLInputElement).files
        const file = files?.[0]
        if (!file)
            return
        if (worker) {
            worker.onmessage = (e) => {
                try {
                    if (e.data.type === 'done') {
                        clearSyncExclusions()
                        void personConfig.replacePersonList(e.data.data)
                        // 提示导入成功
                        toast.open({
                            message: t('error.importSuccess'),
                            type: 'success',
                            position: 'top-right',
                        })
                        // 导入成功后清空file input
                        clearFileInput()
                    }
                    else if (e.data.type === 'error') {
                        if (e.data.message === 'not right template') {
                            toast.open({
                                message: t('error.excelFileError'),
                                type: 'error',
                                position: 'top-right',
                            })
                        }
                        else {
                            toast.open({
                                message: e.data.message || t('error.importFail'),
                                type: 'error',
                                position: 'top-right',
                            })
                        }
                        clearFileInput()
                    }
                }
                finally {
                    loading?.hide()
                }
            }
            worker.onerror = () => {
                loading?.hide()
                clearFileInput()
                toast.open({
                    message: t('error.importFail'),
                    type: 'error',
                    position: 'top-right',
                })
            }
        }
        try {
            const dataBinary = await readFileBinary(file)
            await startWorker(dataBinary)
        }
        catch {
            loading?.hide()
            clearFileInput()
            toast.open({
                message: t('error.importFail'),
                type: 'error',
                position: 'top-right',
            })
        }
    }
    // 清空file input
    function clearFileInput() {
        if (exportInputFileRef.value) {
            exportInputFileRef.value.value = ''
        }
    }
    function downloadTemplate() {
        // 下载
        const templateFileName = i18n.global.t('data.xlsxName')
        const fileUrl = `${baseUrl}${templateFileName}`
        fetch(fileUrl)
            .then((res) => {
                if (!res.ok)
                    throw new Error(`HTTP ${res.status}`)
                return res.blob()
            })
            .then((blob) => {
                const url = window.URL.createObjectURL(blob)
                const a = document.createElement('a')
                a.href = url
                a.download = templateFileName
                a.click()
                window.setTimeout(() => window.URL.revokeObjectURL(url), 1000)
                toast.open({
                    message: t('error.downloadSuccess'),
                    type: 'success',
                    position: 'top-right',
                })
            })
            .catch(() => {
                toast.open({
                    message: t('error.importFail'),
                    type: 'error',
                    position: 'top-right',
                })
            })
    }
    // 导出数据（按字段映射构造表头，避免全局字符串替换误伤宾客姓名或部门内容）
    function exportData() {
        if (allPersonList.value.length === 0)
            return
        const colUid = i18n.global.t('data.number')
        const colName = i18n.global.t('data.name')
        const colDept = i18n.global.t('data.department')
        const colIdentity = i18n.global.t('data.identity')
        const colIsWin = i18n.global.t('data.isWin')
        const colPrizeName = i18n.global.t('data.prizeName')
        const colPrizeTime = i18n.global.t('data.prizeTime')
        const yesLabel = i18n.global.t('data.yes')
        const noLabel = i18n.global.t('data.no')

        const rows = allPersonList.value.map(person => ({
            [colUid]: person.uid ?? '',
            [colName]: person.name ?? '',
            [colDept]: person.department ?? '',
            [colIdentity]: person.identity ?? '',
            [colIsWin]: person.isWin ? yesLabel : noLabel,
            [colPrizeName]: Array.isArray(person.prizeName) ? person.prizeName.join(', ') : '',
            [colPrizeTime]: Array.isArray(person.prizeTime) ? person.prizeTime.join(', ') : '',
        }))

        const ws = XLSX.utils.json_to_sheet(rows)
        const wb = XLSX.utils.book_new()
        XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')
        XLSX.writeFile(wb, 'data.xlsx')
        toast.open({
            message: t('error.exportSuccess'),
            type: 'success',
            position: 'top-right',
        })
    }

    function resetData() {
        personConfig.resetAlreadyPerson()
    }

    function deleteAll() {
        personConfig.deleteAllPerson()
    }

    function delPersonItem(row: IPersonConfig) {
        personConfig.deletePerson(row)
    }
    function addOnePerson(addOnePersonDrawerRef: any, event: any) {
        event.preventDefault()
        // 表单中的验证信息清除

        const personData = addOtherInfo([toRaw(singlePersonData.value)])
        personData[0].id = uuidv4()
        personConfig.addOnePerson(personData)
        // singlePersonData.value = {} as IBasePersonConfig
        addOnePersonDrawerRef.closeDrawer()
        singlePersonData.value = {} as IBasePersonConfig
    }
    return {
        resetData,
        deleteAll,
        handleFileChange,
        exportData,
        alreadyPersonList,
        allPersonList,
        tableColumnList,
        addOnePerson,
        addPersonModalVisible,
        singlePersonData,
        downloadTemplate,
    }
}
