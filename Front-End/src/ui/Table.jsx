function Table({ children }) {
    return (
        <div className="overflow-x-auto rounded-2xl border dark:bg-secondary-800 dark:border-secondary-500 border-gray-200 bg-white shadow-sm">
            <table className="w-full min-w-250 border-collapse text-right text-sm">{children}</table>
        </div>
    )
}

export default Table;

function TableHeader({ children }) {
    return (
        <thead>{children}</thead>
    )
}

function TableBody({ children }) {
    return (
        <tbody>{children}</tbody>
    )
}

function TableRowHead({ children }) {
    return (
        <tr className="border-b font-Vazir-Bold dark:border-secondary-500 border-gray-100 dark:bg-secondary-800 dark:text-white bg-gray-50 text-gray-500">
            {children}
        </tr>
    )
}

function TableRowBody({ children }) {
    return (
        <tr className="border-b border-gray-50 dark:border-secondary-500 transition-colors dark:hover:bg-secondary-600 dark:text-white hover:bg-gray-50/50">{children}</tr>
    )
}

Table.Header = TableHeader;
Table.Body = TableBody;
Table.RowHead = TableRowHead;
Table.RowBody = TableRowBody;