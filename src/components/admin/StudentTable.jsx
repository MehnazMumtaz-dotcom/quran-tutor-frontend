import DataTable from "../common/DataTable";

export default function StudentTable({
  columns,
  data,
  loading,
  onSearch,
  pagination,
  setPagination,
}) {
  return (
    <div className="w-full overflow-x-auto">
      <DataTable
        columns={columns}
        data={data}
        loading={loading}
        onSearch={onSearch}
        pagination={pagination}
        setPagination={setPagination}
      />
    </div>
  );
}