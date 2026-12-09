import type { TableProps } from "../types"

const Table = <T,>(props: TableProps<T>) => {
    return (
        <div className="table-container">
            <table className="table">
                <thead>
                    <tr>
                        {props.columns.map((column) =>
                            <th>{column.header}</th>
                        )};
                    </tr>
                </thead>
                <tbody>
                    {props.data.map((item,rowIndex) =>
                        <tr key={rowIndex}>
                            {props.columns.map((column) =>
                                <td key={column.header}>{column.cell(item)}</td>
                            )}
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default Table