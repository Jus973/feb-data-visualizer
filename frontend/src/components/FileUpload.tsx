"use client";

import { useState } from "react";
import Papa from "papaparse";

export default function FileUpload() {
  const [data, setData] = useState<any[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,   
      dynamicTyping: true,
      complete: (results) => {
        console.log("Parsed CSV:", results.data);
        setData(results.data as any[]);
      },
    });
  };

  return (
    <div className="p-4 border rounded bg-white shadow">
      <input type="file" accept=".csv" onChange={handleFileUpload} />
      <pre className="mt-4 max-h-64 overflow-auto text-xs">
        {JSON.stringify(data.slice(0, 5), null, 2)}
      </pre>
    </div>
  );
}
