import React, { useCallback, useMemo, useRef, useEffect } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

function ProductTable({ products, addToCart, searchText }) {
  const gridRef = useRef(null);

  const columnDefs = useMemo(
    () => [
      {
        headerName: "",
        checkboxSelection: true,
        headerCheckboxSelection: true,
        width: 40,
      },
      { field: "id", sortable: true, filter: "agNumberColumnFilter" },
      { field: "name", sortable: true, filter: true },
      { field: "category", sortable: true, filter: true },
      { field: "style", sortable: true, filter: true },
      {
        field: "price",
        sortable: true,
        filter: "agNumberColumnFilter",
        valueFormatter: (p) => `$${p.value.toFixed(2)}`,
      },
      {
        field: "rating",
        sortable: true,
        filter: "agNumberColumnFilter",
      },
      {
        headerName: "Sale",
        field: "onSale",
        valueFormatter: (p) => (p.value ? "Yes" : "No"),
        sortable: true,
        filter: true,
      },
    ],
    []
  );

  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      minWidth: 100,
      resizable: true,
    }),
    []
  );

  // ✔ Correct selection handler
  const onSelectionChanged = useCallback(() => {
    if (!gridRef.current) return;
    const selectedRows = gridRef.current.api.getSelectedRows();
    selectedRows.forEach((row) => addToCart(row));
  }, [addToCart]);

  // ✔ Correct onGridReady
  const onGridReady = useCallback((params) => {
    gridRef.current = params.api;
    params.api.setQuickFilter(searchText);
  }, [searchText]);

  // ✔ Apply search filter safely inside useEffect (NOT render)
  useEffect(() => {
    if (gridRef.current) {
      gridRef.current.setQuickFilter(searchText);
    }
  }, [searchText]);

  return (
    <div className="table-wrapper">
      <h3>Products Table (AG Grid)</h3>

      <div className="ag-theme-alpine" style={{ width: "100%", height: 300 }}>
        <AgGridReact
          rowData={products}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          rowSelection="multiple"
          onGridReady={onGridReady}
          onSelectionChanged={onSelectionChanged}
        />
      </div>

      <p className="table-hint">
        ✅ Type in the search box to filter.<br />
        ✅ Tick checkbox to add product to cart.
      </p>
    </div>
  );
}

export default ProductTable;
