function Table({ children }) {
    return (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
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
        <tr className="border-b font-Vazir-Bold border-gray-100 bg-gray-50 text-gray-500">
            {children}
        </tr>
    )
}

function TableRowBody({ children }) {
    return (
        <tr className="border-b border-gray-50 transition-colors hover:bg-gray-50/50">{children}</tr>
    )
}

Table.Header = TableHeader;
Table.Body = TableBody;
Table.RowHead = TableRowHead;
Table.RowBody = TableRowBody;