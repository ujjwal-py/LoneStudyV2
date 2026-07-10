import mongoose from "mongoose";

const connection = async () => {
    await mongoose.connect(process.env.MONGO_URI);

    try {
        await mongoose.connection.db.collection('users').dropIndex('username_1');
        console.log('Dropped stale username index from users collection');
    } catch (err) {
        if (err?.codeName !== 'IndexNotFound' && err?.code !== 27) {
            console.log('Index cleanup skipped:', err.message);
        }
    }
}


export default connection;
