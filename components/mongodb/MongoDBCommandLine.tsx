"use client";

import { useEffect, useState } from "react";

export function MongoDBCommandLine({ htmlBlocks }: { htmlBlocks: string[] }) {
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
      <div className="fixed top-5 right-6 rounded-xl shadow-lg  text-sm z-50">
        <div className="flex w-46 flex-col  items-start  mb-6">
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("show-dbs")}>
            แสดง DB
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("create-collection")}>
            สร้าง Collection
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("drop-db")}>
            ลบ DB
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("insert-one")}>
            Insert One
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("find")}>
            Find
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("insert-many")}>
            Insert Many
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("sort-asc")}>
            Sort ASC
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("sort-desc")}>
            Sort DESC
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("limit")}>
            Limit
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("projection")}>
            Projection
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("update")}>
            Update
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("update-many")}>
            Update Many
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("delete-one")}>
            Delete One
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("delete-many")}>
            Delete Many
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("fine-notequal")}>
            $ne
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("find-lessthan")}>
            $lt
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("find-lte")}>
            $lte
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("find-gt")}>
            $gt
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("find-gte")}>
            $gte
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("find-in")}>
            $in
          </button>
          <button
            className="hover:cursor-pointer hover:bg-gray-700 p-2 "
            onClick={() => scrollTo("find-nin")}>
            $nin
          </button>
        </div>
      </div>
      {/* body */}
      <div className="space-y-5 flex flex-col justify-center  ">
        <div
          id="show-dbs"
          className={`flex flex-col transition-colors
    ${activeId === "show-dbs" ? "bg-orange-800 " : ""}
  `}>
          <p className="text-lg ">- แสดง database </p>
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
          <p className="text-lg ">- สร้าง Collection</p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[1] }}
          />
        </div>

        <div
          id="drop-db"
          className={`flex flex-col transition-colors
    ${activeId === "drop-db" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">- ลบ Database</p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[2] }}
          />
        </div>
        <div
          id="insert-one"
          className={`flex flex-col transition-colors
    ${activeId === "insert-one" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">- เพิ่ม 1 Document ใน Collection</p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[3] }}
          />
        </div>
        <div
          id="find"
          className={`flex flex-col transition-colors
    ${activeId === "find" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">- ค้นหาข้อมูลใน Collection</p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[4] }}
          />
        </div>
        <div
          id="insert-many"
          className={`flex flex-col transition-colors
    ${activeId === "insert-many" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">- เพิ่มหลาย Document ใน Collection</p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[5] }}
          />
        </div>
        <div
          id="sort-asc"
          className={`flex flex-col transition-colors
    ${activeId === "sort-asc" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">- เรียกข้อมูลจาก น้อยไปมาก หรือ A-Z</p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[6] }}
          />
        </div>
        <div
          id="sort-desc"
          className={`flex flex-col transition-colors
    ${activeId === "sort-desc" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">- เรียกข้อมูลจาก มากไปน้อย หรือ Z-A</p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[7] }}
          />
        </div>
        <div
          id="limit"
          className={`flex flex-col transition-colors
    ${activeId === "limit" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">- จำกัด 1 ข้อมูล</p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[8] }}
          />
        </div>
        <div
          id="projection"
          className={`flex flex-col transition-colors
    ${activeId === "projection" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">- แสดงเฉพาะ field name</p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[9] }}
          />
        </div>
        <div
          id="update"
          className={`flex flex-col transition-colors
    ${activeId === "update" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">- update ข้อมูล</p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[10] }}
          />
        </div>
        <div
          id="update-many"
          className={`flex flex-col transition-colors
    ${activeId === "update-many" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">
            - ทุก document field.name จะเป็น 'balldev2'{" "}
          </p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[11] }}
          />
        </div>
        <div
          id="delete-one"
          className={`flex flex-col transition-colors
    ${activeId === "delete-one" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">
            - delete document ข้อมูลที่เท่ากับ 'balldev1' 1 documenty
          </p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[12] }}
          />
        </div>
        <div
          id="delete-many"
          className={`flex flex-col transition-colors
    ${activeId === "delete-many" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">
            - delete document ข้อมูลที่เท่ากับ 'balldev1' ทุก documenty
          </p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[13] }}
          />
        </div>
        <div
          id="fine-notequal"
          className={`flex flex-col transition-colors
    ${activeId === "fine-notequal" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">
            - หาทุกข้อมูลที่ !== balldev1 , $ne = Not Equal
          </p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[14] }}
          />
        </div>
        <div
          id="find-lessthan"
          className={`flex flex-col transition-colors
    ${activeId === "find-lessthan" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">- หาทุกข้อมูลที่ น้อยกว่า $lt = Less Than </p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[15] }}
          />
        </div>
        <div
          id="find-lte"
          className={`flex flex-col transition-colors
    ${activeId === "find-lte" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">
            - หาทุกข้อมูลที่ น้อยกว่าหรือเท่ากับ $lte = Less Than or Equal{" "}
          </p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[16] }}
          />
        </div>
        <div
          id="find-gt"
          className={`flex flex-col transition-colors
    ${activeId === "find-gt" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">
            - หาทุกข้อมูลที่ มากกว่า $gt = Greater Than{" "}
          </p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[17] }}
          />
        </div>
        <div
          id="find-gte"
          className={`flex flex-col transition-colors
    ${activeId === "find-gte" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">
            - หาทุกข้อมูลที่ มากกว่าหรือเท่ากับ $gte = Greater Than{" "}
          </p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[17] }}
          />
        </div>
        <div
          id="find-in"
          className={`flex flex-col transition-colors
    ${activeId === "find-in" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">- หาทุกข้อมูลที่อยุ่ในกลุ่มนี้ $in</p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[18] }}
          />
        </div>
        <div
          id="find-nin"
          className={`flex flex-col transition-colors
    ${activeId === "find-nin" ? "bg-yellow-600" : ""}
  `}>
          <p className="text-lg ">- หาทุกข้อมูลที่ไม่อยุ่ในกลุ่มนี้ $nin</p>
          <div
            className="space-y-2 mt-4"
            dangerouslySetInnerHTML={{ __html: htmlBlocks[19] }}
          />
        </div>
      </div>
    </>
  );
}
