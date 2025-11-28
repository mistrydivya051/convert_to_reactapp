
const BookTable = ({ books }) => {
    return (
        <table className="table table-striped table-hover table-bordered table-responsive">
            <thead>
                <tr>
                    <th>N°</th>
                    <th>Serial</th>
                    <th>Tags</th>
                    <th>Publishing Company</th>
                    <th>Inventory</th>
                    <th>Units Sold</th>
                </tr>
            </thead>
            <tbody>
                { books.map((book) => (
                    <tr key= {book._id}>
                        <td>{book._id}</td>
                        <td>{book.serial}</td>
                        <td>{book.tags.join(', ')}</td>
                        <td>{book.publishingCompany}</td>
                        <td>{book.inventory}</td>
                        <td>{book.unitsSold}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default BookTable;