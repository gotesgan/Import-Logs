import { useState, useEffect } from "react";
import "./App.css";
import Table from "./componts/table";

function App() {
  const [tableRow, setTableRow] = useState([]);
  const [tableHeader, setTableHeader] = useState([
    "Feed URL",
    "Total",
    "New",
    "Updated",
    "Failed",
    "Status",
    "Started At",
  ]);

  const fetchTableData = async () => {
    const response = await fetch(
      "http://localhost:8080/api/v1/logs/"
    );
    const data = await response.json();

    // Convert API data → table rows
    const rows = data.map((item) => [
      item.url,
      item.totalJob,
      item.new,
      item.updated,
      item.faild,
      item.status,
      new Date(item.startedAt).toLocaleString(),
    ]);

    setTableRow(rows);
  };

  useEffect(() => {
    fetchTableData();
  }, []);

  return (
    <>
      <Table tableHeader={tableHeader} tableRow={tableRow} />
    </>
  );
}

export default App;
