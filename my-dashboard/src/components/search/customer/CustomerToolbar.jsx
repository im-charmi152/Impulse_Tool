// Toolbar above the fields: Copy All and Export for the current tab.
import { Copy, Download } from "lucide-react";

export default function CustomerToolbar({ onCopy, onExport, copied }) {
  return (
    <div className="cd-toolbar">
      <div className="cd-actions">
        {/* <button type="button" className="cd-copy" onClick={onCopy}>
          <Copy size={14} />
          {copied ? "Copied" : "Copy All"}
        </button> */}
        <button type="button" className="cd-copy" onClick={onExport}>
          <Download size={14} />
          Export
        </button>
      </div>
    </div>
  );
}
