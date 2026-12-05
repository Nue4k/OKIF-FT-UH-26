import { adminDb } from "@/lib/firebase-admin";
import { Berita } from "../../types/models";
import { generateSlug } from "@/lib/utils/slugify";
import { deleteImageFromCloudinary } from "@/lib/cloudinary-server";

const COLLECTION_NAME = "berita";
const getCollection = () => adminDb.collection(COLLECTION_NAME);

export const beritaService = {
  /**
   * Mengambil semua berita.
   * Jika isAdmin false, hanya ambil yang berstatus PUBLISHED.
   */
  async getAll(isAdmin: boolean = false, limitCount?: number): Promise<Berita[]> {
    let query: FirebaseFirestore.Query = getCollection();
    
    if (!isAdmin) {
      query = query.where("status", "==", "PUBLISHED");
    }

    const snapshot = await query.get();
    const results = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Berita[];

    // Sort in memory to avoid requiring a composite index in Firebase
    results.sort((a, b) => ((b.createdAt || 0) - (a.createdAt || 0)));

    if (limitCount && limitCount > 0) {
      return results.slice(0, limitCount);
    }

    return results;
  },

  /**
   * Mengambil berita berdasarkan slug (Untuk halaman detail publik)
   */
  async getBySlug(slug: string): Promise<Berita | null> {
    const snapshot = await getCollection()
      .where("slug", "==", slug)
      .where("status", "==", "PUBLISHED")
      .limit(1)
      .get();

    if (snapshot.empty) return null;

    const doc = snapshot.docs[0];
    return { id: doc.id, ...doc.data() } as Berita;
  },

  /**
   * Mengambil berita berdasarkan ID (Untuk edit admin)
   */
  async getById(id: string): Promise<Berita | null> {
    const doc = await getCollection().doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() } as Berita;
  },

  /**
   * Menyimpan berita baru
   */
  async create(data: Omit<Berita, "id" | "createdAt" | "updatedAt">): Promise<{ id: string; slug: string }> {
    const now = Date.now();
    const slug = generateSlug(data.title);
    
    // Pastikan slug unik
    let slugExists = true;
    let counter = 1;
    let uniqueSlug = slug;

    while (slugExists) {
      const snapshot = await getCollection().where("slug", "==", uniqueSlug).get();
      if (snapshot.empty) {
        slugExists = false;
      } else {
        uniqueSlug = `${slug}-${counter}`;
        counter++;
      }
    }

    const newData = {
      ...data,
      slug: uniqueSlug,
      status: data.status || "PUBLISHED", // Default to published if not provided
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await getCollection().add(newData);
    return { id: docRef.id, slug: uniqueSlug };
  },

  /**
   * Memperbarui berita berdasarkan ID
   */
  async update(id: string, data: Partial<Berita>): Promise<void> {
    const docRef = getCollection().doc(id);
    const doc = await docRef.get();
    const oldData = doc.data() as Berita | undefined;

    const updateData: Record<string, unknown> = {
      ...data,
      updatedAt: Date.now()
    };

    // Jika judul diupdate, kita MUNGKIN ingin update slug, tapi biasanya slug dibiarkan tetap
    // agar URL lama tidak mati. Kita asumsikan slug tidak diubah otomatis di sini.

    await docRef.update(updateData);

    // Hapus gambar lama dari Cloudinary hanya setelah update Firestore berhasil
    if (data.image !== undefined && oldData?.image && data.image !== oldData.image) {
      await deleteImageFromCloudinary(oldData.image);
    }
  },

  /**
   * Menghapus berita berdasarkan ID
   */
  async delete(id: string): Promise<void> {
    const docRef = getCollection().doc(id);
    const doc = await docRef.get();
    const data = doc.data() as Berita | undefined;

    // Hapus dari Firestore terlebih dahulu
    await docRef.delete();

    // Baru hapus gambar dari Cloudinary
    if (data?.image) {
      await deleteImageFromCloudinary(data.image);
    }
  }
};
