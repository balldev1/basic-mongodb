import { codeToHtml } from "shiki";
import { MongoDBCommandLine } from "@/components/mongodb/MongoDBCommandLine";

export default async function MongoDBCommandLinePage() {
  const codes = [
    `
  test> showdbs
  admin 40 Kib
  onfig 84 Kib
  local 40 Kib
 `,
    `
  test> db.createCollection("student")
  { ok : 1 }
  `,
    `
  school> db.dropDatabase()
  { ok : 1 , dropped: "school"}
  `,
    `
  school> db.students.insertOne({name:"balldev1"})
  {
    acknowledged: true,
    insertedId: ObjectId("642c0d0ce...)
  }
  `,
    `
  school> db.students.find()
  [
    {
      _id: ObjectId("642c0d0ce...)
      name: 'balldev',
    }
  ]
  `,
    `
  school> db.students.insertMany([{name:"balldev1",name:"balldev2"}])
  {
    acknowledged: true,
    insertedIds:{
      '0':  ObjectId("642c0d0ce...),
      '1':  ObjectId("642c020ce...)
    }
  }
  `,
    `
  school> db.students.find().sort({name:1})
  [
    {
      _id : ObjectId("642c0d0ce...),
      name : "A"
    },
    {
      _id : ObjectId("642c0d0ce...),
      name : "B"
    }
  ]
  `,
    `
  school> db.students.find().sort({name:-1})
  [
    {
      _id : ObjectId("642c0d0ce...),
      name : "B"
    },
    {
      _id : ObjectId("642c0d0ce...),
      name : "A"
    }
  ]
  `,
    `
  school> db.students.find().limit(1)
  [
    {
      _id : ObjectId("642c0d0ce...),
      name : "B"
    }
  ]
  `,
    `
  school> db.students.find({},{name:true})
  [
    {
      _id : ObjectId("642c0d0ce...),
      name : "A"
    }
  ]
  `,
    `
  school> db.students.updateOne({name:"balldev1"},{$set:{name:"balldev2}})
  
  field -> name : balldev1 -> name : balldev2
  `,
    `
  school> db.students.updateMany({},{$set:{name:"balldev2}})
  
  document.name -> name : balldev2
  `,
    `
  school> db.students.deleteOne({name:"balldev1"})
  
  delete 1 document -> if field === name : "balldev1"
  `,
    `
  school> db.students.deleteMany({name:"balldev1"})
  
  delete all document -> if field === name : "balldev1"
  `,
    `
  school> db.students.find(name:{$ne:"balldev1"})
  [
    {
      _id : ObjectId("642c0d0ce...),
      name : "A"
    }
  ]
  `,
    `
  school> db.students.find(age:{$lt:20})
  [
    {
      _id : ObjectId("642c0d0ce...),
      age : 19
    }
  ]
  `,
    `
  school> db.students.find(age:{$gt:20})
  [
    {
      _id : ObjectId("642c0d0ce...),
      age : 21
    }
  ]
  `,
    `
  school> db.students.find(age:{$gte:20})
  [
    {
      _id : ObjectId("642c0d0ce...),
      age : 20
    }
  ]
  `,
    `
  school> db.students.find(name:{$in:["balldev1","balldev2"]})
  [
    {
      _id : ObjectId("642c0d0ce...),
      name : "balldev1"
    },
     {
      _id : ObjectId("652c0d0ce...),
      name : "balldev2"
    }
  ]
  `,
    `
  school> db.students.find(name:{$nin:["balldev1","balldev2"]})
  [
    {
      _id : ObjectId("642c0d0ce...),
      name : "balldev3"
    }
  ]
  `,
  ];

  const htmlBlocks = await Promise.all(
    codes.map((code) =>
      codeToHtml(code, {
        lang: "javascript",
        theme: "github-dark",
      }),
    ),
  );

  return (
    <div className="p-5 mx-96">
      <h2 className="text-4xl font-bold mb-4">MongoDb Commando</h2>
      {/* ส่ง html ไปให้ client เช็คสิทธิ์ */}
      <MongoDBCommandLine htmlBlocks={htmlBlocks} />
    </div>
  );
}
