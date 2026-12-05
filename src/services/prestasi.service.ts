import { adminDb } from "@/lib/firebase-admin";
import { Prestasi } from "../../types/models";
import { deleteImageFromCloudinary } from "@/lib/cloudinary-server";

const COLLECTION_NAME = "prestasi";
const getCollection = () => adminDb.collection(COLLECTION_NAME);

export const prestasiService = {
  /**
   * Mengambil semua prestasi.
   */
  async getAll(isAdmin: boolean = false): Promise<Prestasi[]> {
    let query: FirebaseFirestore.Query = getCollection();
    
    if (!isAdmin) {
      query = query.where("status", "==", "PUBLISHED");
    }

    const snapshot = await query.get();
    const results = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Prestasi[];

    // Sort in memory to avoid requiring a composite index in Firebase
    results.sort((a, b) => ((b.createdAt || 0) - (a.createdAt || 0)));

    return results;
  },

  async getById(id: string): Promise<Prestasi | null> {
    const doc = await getCollection().doc(id).get();
    if (!doc.exists) return null;
    
    const data = doc.data() as Prestasi;
    
    // Jika bukan admin dan status bukan PUBLISHED, kita asumsikan detailnya tidak bisa diakses publik
    // Namun getById di sini bisa jadi dipanggil admin. Logika admin/publik biasanya di route.ts.
    return { id: doc.id, ...data };
  },

  async create(data: Omit<Prestasi, "id" | "createdAt" | "updatedAt">): Promise<{ id: string }> {
    const now = Date.now();
    
    const newData = {
      ...data,
      status: data.status || "PUBLISHED",
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await getCollection().add(newData);
    return { id: docRef.id };
  },

  async update(id: string, data: Partial<Prestasi>): Promise<void> {
    const docRef = getCollection().doc(id);
    const doc = await docRef.get();
    const oldData = doc.data() as Prestasi | undefined;

    const updateData: Record<string, unknown> = {
      ...data,
      updatedAt: Date.now()
    };
    await docRef.update(updateData);

    // Hapus gambar lama dari Cloudinary hanya setelah update Firestore berhasil
    if (data.image !== undefined && oldData?.image && data.image !== oldData.image) {
      await deleteImageFromCloudinary(oldData.image);
    }
  },

  async delete(id: string): Promise<void> {
    const docRef = getCollection().doc(id);
    const doc = await docRef.get();
    const data = doc.data() as Prestasi | undefined;

    // Hapus dari Firestore terlebih dahulu
    await docRef.delete();

    // Baru hapus gambar dari Cloudinary
    if (data?.image) {
      await deleteImageFromCloudinary(data.image);
    }
  }
};
