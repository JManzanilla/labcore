import { Printer, X } from 'lucide-react';

export interface PrintableResultRow {
    parameter: string;
    value: string;
    unit?: string;
    referenceRange?: string; // ej. "70 - 100 mg/dL" o "Negativo"
    status?: 'Normal' | 'Alto' | 'Bajo' | 'Positivo' | 'Pendiente';
}

export interface PrintableOrder {
    folio: string;
    patientName: string;
    age?: string;
    sex?: string;
    doctor?: string;
    sampleDate: string;
    reportDate: string;
    category: string; // ej. "Estudios Sanguíneos"
    studyName: string; // ej. "Química Sanguínea 6 Elementos"
    validatedBy?: string;
    observations?: string;
    rows: PrintableResultRow[];
}

interface PrintReportPreviewModalProps {
    order: PrintableOrder | null;
    labName?: string;
    logoUrl?: string | null;
    onClose: () => void;
}

export function PrintReportPreviewModal({
    order,
    labName = 'LabCore',
    logoUrl,
    onClose,
}: PrintReportPreviewModalProps) {
    if (!order) return null;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-900/60 backdrop-blur-sm print:static print:bg-transparent print:backdrop-blur-none">
            {/* Barra superior del modal (se oculta al imprimir) */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900 print:hidden">
                <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        Vista previa del reporte — {order.folio}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        Verifica los resultados y rangos normales antes de imprimir o guardar como PDF.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={handlePrint}
                        className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-700"
                    >
                        <Printer className="h-4 w-4" />
                        Imprimir / Guardar PDF
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                        <X className="h-4 w-4" />
                        Cerrar
                    </button>
                </div>
            </div>

            {/* Área con scroll que simula la hoja tamaño carta */}
            <div className="flex-1 overflow-y-auto p-6 print:overflow-visible print:p-0">
                <div
                    id="print-report"
                    className="mx-auto min-h-[1056px] w-full max-w-[816px] rounded-xl bg-white p-10 text-slate-900 shadow-2xl print:min-h-0 print:max-w-none print:rounded-none print:p-0 print:shadow-none"
                >
                    {/* Encabezado del laboratorio */}
                    <div className="mb-5 flex items-start justify-between border-b-2 border-slate-900 pb-4">
                        <div className="flex items-center gap-3">
                            {logoUrl ? (
                                <img src={logoUrl} alt={labName} className="h-12 w-12 object-contain" />
                            ) : (
                                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-900 text-lg font-bold text-white">
                                    {labName.charAt(0).toUpperCase()}
                                </div>
                            )}
                            <div>
                                <h1 className="text-xl font-bold tracking-tight text-slate-900">{labName}</h1>
                                <p className="text-xs text-slate-600">
                                    Laboratorio de Análisis Clínicos y Microbiología
                                </p>
                            </div>
                        </div>

                        <div className="space-y-0.5 text-right text-xs text-slate-700">
                            <p className="text-sm font-bold text-slate-900">Folio: {order.folio}</p>
                            <p>Fecha toma: {order.sampleDate}</p>
                            <p>Fecha reporte: {order.reportDate}</p>
                        </div>
                    </div>

                    {/* Datos del paciente */}
                    <div className="mb-6 grid grid-cols-2 gap-x-8 gap-y-2 rounded-lg border border-slate-300 p-3.5 text-xs">
                        <div>
                            <span className="text-slate-500">Paciente: </span>
                            <span className="font-semibold text-slate-900">{order.patientName}</span>
                        </div>
                        <div>
                            <span className="text-slate-500">Médico: </span>
                            <span className="font-medium text-slate-900">
                                {order.doctor || 'A quien corresponda'}
                            </span>
                        </div>
                        <div>
                            <span className="text-slate-500">Edad / Sexo: </span>
                            <span className="font-medium text-slate-900">
                                {order.age || '—'} / {order.sex || '—'}
                            </span>
                        </div>
                        <div>
                            <span className="text-slate-500">Tipo de examen: </span>
                            <span className="font-semibold text-slate-900">{order.category}</span>
                        </div>
                    </div>

                    {/* Nombre del estudio */}
                    <div className="mb-3">
                        <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900">
                            {order.studyName}
                        </h2>
                    </div>

                    {/* Tabla de resultados */}
                    <table className="mb-6 w-full border-collapse text-xs">
                        <thead>
                            <tr className="border-y border-slate-900 bg-slate-100 text-left text-[11px] uppercase tracking-wider text-slate-700">
                                <th className="px-3 py-2.5 font-semibold">Estudio / Parámetro</th>
                                <th className="px-3 py-2.5 text-right font-semibold">Resultado</th>
                                <th className="px-3 py-2.5 font-semibold">Unidad</th>
                                <th className="px-3 py-2.5 font-semibold">Valor Normal (Rango)</th>
                                <th className="px-3 py-2.5 text-center font-semibold">Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            {order.rows.map((row, idx) => {
                                const isOutOfRange =
                                    row.status === 'Alto' || row.status === 'Bajo' || row.status === 'Positivo';
                                return (
                                    <tr
                                        key={`${row.parameter}-${idx}`}
                                        className="border-b border-slate-200 align-middle"
                                    >
                                        <td className="px-3 py-2.5 font-medium text-slate-900">{row.parameter}</td>
                                        <td
                                            className={`px-3 py-2.5 text-right font-bold ${isOutOfRange ? 'text-rose-700' : 'text-slate-900'
                                                }`}
                                        >
                                            {row.value || '—'}
                                        </td>
                                        <td className="px-3 py-2.5 text-slate-600">{row.unit || '—'}</td>
                                        <td className="px-3 py-2.5 text-slate-700">{row.referenceRange || 'N/A'}</td>
                                        <td className="px-3 py-2.5 text-center">
                                            {row.status ? (
                                                <span
                                                    className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${row.status === 'Normal'
                                                            ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                                                            : isOutOfRange
                                                                ? 'border border-rose-200 bg-rose-50 text-rose-700'
                                                                : 'bg-slate-100 text-slate-600'
                                                        }`}
                                                >
                                                    {row.status}
                                                </span>
                                            ) : (
                                                '—'
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>

                    {/* Observaciones */}
                    {order.observations && (
                        <div className="mb-8 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                            <p className="mb-1 font-semibold text-slate-700">Observaciones:</p>
                            <p className="whitespace-pre-line text-slate-700">{order.observations}</p>
                        </div>
                    )}

                    {/* Pie de página y firma */}
                    <div className="mt-12 flex items-end justify-between border-t border-slate-300 pt-4 text-[11px] text-slate-600">
                        <div>
                            <p>Este documento es un reporte de resultados clínicos.</p>
                            <p>Consulte a su médico para la interpretación adecuada.</p>
                        </div>
                        <div className="w-56 text-center">
                            <div className="mb-1 border-b border-slate-800" />
                            <p className="font-semibold text-slate-900">
                                {order.validatedBy || 'Responsable Sanitario'}
                            </p>
                            <p>Firma y validación</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
