function FilterInput({ filterTerm, onFilterChange }) {
    return (
        <div  className="filter-control">
            <label htmlFor="filterInput">Search todos:</label>
            <input
                type="text"
                id="filterInput"
                name="filter"
                value={filterTerm}
                onChange={(e) => onFilterChange(e.target.value)}
                placeholder="Search by title..."
            />
        </div>
    );
}
 export default FilterInput;