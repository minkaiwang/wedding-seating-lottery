import * as XLSX from 'xlsx'
import { addOtherInfo } from '@/utils'
import { hasValidPersonImportHeaders } from '@/utils/excelImportValidation'

const FALLBACK_TEMPLATE_HEADERS = ['uid', 'name', 'department', 'identity', 'avatar']

// 定义消息类型
interface WorkerMessage {
    type: 'start' | 'stop' | 'reset'
    data: any
    templateData: any
}

let allData: any[] = []

// 接收主线程消息
globalThis.onmessage = async (e: MessageEvent<WorkerMessage>) => {
    switch (e.data.type) {
        case 'start':
        {
            try {
                const fileData = e.data.data
                const templateData = e.data.templateData

                const workBook = XLSX.read(fileData, { type: 'binary', cellDates: true })
                const firstSheetName = workBook.SheetNames[0]
                if (!firstSheetName) {
                    globalThis.postMessage({
                        type: 'error',
                        data: null,
                        message: 'not right template',
                    })
                    return
                }
                const workSheet = workBook.Sheets[firstSheetName]
                const excelData: Record<string, unknown>[] = XLSX.utils.sheet_to_json(workSheet)
                if (excelData.length === 0) {
                    globalThis.postMessage({
                        type: 'error',
                        data: null,
                        message: 'not right template',
                    })
                    return
                }

                let templateHeader = FALLBACK_TEMPLATE_HEADERS
                if (templateData) {
                    try {
                        const templateWorkBook = XLSX.read(templateData, { type: 'array', cellDates: true })
                        const templateSheet = templateWorkBook.Sheets[templateWorkBook.SheetNames[0]]
                        const templateExcelData: Record<string, unknown>[] = XLSX.utils.sheet_to_json(templateSheet)
                        if (templateExcelData.length > 0) {
                            templateHeader = Object.keys(templateExcelData[0])
                        }
                    }
                    catch {
                        // Fall back to known template headers if template file is unreadable.
                    }
                }

                const header = Object.keys(excelData[0])
                if (!hasValidPersonImportHeaders(templateHeader, header)) {
                    globalThis.postMessage({
                        type: 'error',
                        data: null,
                        message: 'not right template',
                    })
                    return
                }
                allData = addOtherInfo(excelData)
                globalThis.postMessage({
                    type: 'done',
                    data: allData,
                    message: '读取完成',
                })
            }
            catch (err) {
                globalThis.postMessage({
                    type: 'error',
                    data: null,
                    message: err instanceof Error ? err.message : '读取失败',
                })
            }
            break
        }
        default:
            globalThis.postMessage({
                type: 'fail',
                data: null,
                message: '读取失败',
            })
            break
    }
}
