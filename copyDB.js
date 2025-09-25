import { MongoClient } from "mongodb";

// const sourceUri = "mongodb+srv://easy_learning_platform_user:X6zgROsX1NIi0LC0@cluster0.zojx33n.mongodb.net/easy_learning_platform";
const sourceUri = "mongodb+srv://easy_learning_platform_user:X6zgROsX1NIi0LC0@cluster0.zojx33n.mongodb.net/easy_learning_platform";
const targetUri = "mongodb+srv://easy_job_preparation:20NH7EdUgu0IPkr3@cluster0.9f4htpa.mongodb.net/easy_learning_platform";

async function copyDatabase() {
  const clientSource = new MongoClient(sourceUri);
  const clientTarget = new MongoClient(targetUri);

  try {
    await clientSource.connect();
    await clientTarget.connect();

    const sourceDb = clientSource.db(); // defaults to database in URI
    const targetDb = clientTarget.db(); // defaults to database in URI

    const collections = await sourceDb.listCollections().toArray();

    for (let coll of collections) {
      const documents = await sourceDb.collection(coll.name).find().toArray();
      if (documents.length > 0) {
        // Clear target collection first (optional)
        await targetDb.collection(coll.name).deleteMany({});
        await targetDb.collection(coll.name).insertMany(documents);
        console.log(`Copied collection: ${coll.name}`);
      }
    }

    console.log("Database copied successfully!");
  } catch (err) {
    console.error("Error copying database:", err);
  } finally {
    await clientSource.close();
    await clientTarget.close();
  }
}

copyDatabase();
