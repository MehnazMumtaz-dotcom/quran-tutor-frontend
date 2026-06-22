export default function ConfirmDialog({
  isOpen,
  title = "Confirm Delete",
  message = "Are you sure you want to delete this item?",
  onConfirm,
  onCancel,
  confirmText = "Delete",
  cancelText = "Cancel",
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">

        {/* TITLE */}
        <h2 className="text-lg font-semibold text-red-600">
          {title}
        </h2>

        {/* MESSAGE */}
        <p className="text-gray-600 mt-2 text-sm">
          {message}
        </p>

        {/* BUTTONS */}
        <div className="flex justify-end gap-3 mt-6">

          {/* CANCEL */}
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm border rounded-md hover:bg-gray-100"
          >
            {cancelText}
          </button>

          {/* CONFIRM */}
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
          >
            {confirmText}
          </button>

        </div>

      </div>

    </div>
  );
}