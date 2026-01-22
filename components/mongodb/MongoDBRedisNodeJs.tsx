"use client";

import { useEffect, useState } from "react";

export function MongoDBRedisNodeJs({ htmlBlocks }: { htmlBlocks: string[] }) {
  // const [ok, setOk] = useState(false);
  const [value, setValue] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);

  // useEffect(() => {
  //   if (localStorage.getItem("stored") === "ง่วง") {
  //     setOk(true);
  //   }
  // }, []);

  // const submit = () => {
  //   if (value === "ง่วง") {
  //     localStorage.setItem("stored", "ง่วง");
  //     setOk(true);
  //   } else {
  //     alert("รหัสไม่ถูกต้อง");
  //   }
  // };

  // if (!ok) {
  //   return (
  //     <div className="max-w-sm space-y-3">
  //       <p>กรอกรหัสเพื่อดู code</p>
  //       <input
  //         className="border px-3 py-2 w-full rounded"
  //         value={value}
  //         onChange={(e) => setValue(e.target.value)}
  //         placeholder="Enter code"
  //       />
  //       <button
  //         onClick={submit}
  //         className="bg-black text-white px-4 py-2 rounded">
  //         ยืนยัน
  //       </button>
  //     </div>
  //   );
  // }

  const scrollTo = (id: string) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      {/* sidebar */}
      {/* <div className="fixed top-5 right-6 rounded-xl shadow-lg  text-sm z-50">
        <div className="flex w-46 flex-col  items-start  mb-6">
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("show-dbs")}>
            แสดง DB
          </button>
        </div>
      </div> */}
      {/* body */}
      <div className="space-y-5 flex flex-col justify-center  ">
        <div
          id="show-dbs"
          className={`flex flex-col transition-colors
    ${activeId === "show-dbs" ? "bg-orange-800 " : ""}
  `}>
          <div
            className="space-y-5 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[0] }}
          />
        </div>

        <div
          id="create-collection"
          className={`flex flex-col transition-colors
    ${activeId === "create-collection" ? "bg-yellow-600" : ""}
  `}>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[1] }}
          />
        </div>
        <div
          id="create-collection"
          className={`flex flex-col transition-colors
    ${activeId === "create-collection" ? "bg-yellow-600" : ""}
  `}>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[2] }}
          />
        </div>
        <div
          id="create-collection"
          className={`flex flex-col transition-colors
    ${activeId === "create-collection" ? "bg-yellow-600" : ""}
  `}>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[3] }}
          />
        </div>
        <div
          id="create-collection"
          className={`flex flex-col transition-colors
    ${activeId === "create-collection" ? "bg-yellow-600" : ""}
  `}>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[4] }}
          />
        </div>
        <div
          id="create-collection"
          className={`flex flex-col transition-colors
    ${activeId === "create-collection" ? "bg-yellow-600" : ""}
  `}>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[5] }}
          />
        </div>
      </div>
    </>
  );
}
