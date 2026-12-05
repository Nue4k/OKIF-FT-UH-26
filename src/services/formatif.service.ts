import { adminDb } from "@/lib/firebase-admin";
import { Formatif } from "../../types/models";
import { generateSlug } from "@/lib/utils/slugify";
import { deleteImageFromCloudinary } from "@/lib/cloudinary-server";

const COLLECTION_NAME = "formatif";
const getCollection = () => adminDb.collection(COLLECTION_NAME);

export const formatifService = {
  /**
   * Mengambil semua formatif.
   */
  async getAll(isAdmin: boolean = false, limitCount?: number): Promise<Formatif[]> {
    let query: FirebaseFirestore.Query = getCollection();
    
    if (!isAdmin) {
      query = query.where("status", "==", "PUBLISHED");
    }

    const snapshot = await query.get();
    const results = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Formatif[];

    // Sort in memory to avoid requiring a composite index in Firebase
    results.sort((a, b) => ((b.createdAt || 0) - (a.createdAt || 0)));

    if (limitCount && limitCount > 0) {
      return results.slice(0, limitCount);
    }

    return results;
  },

  async getBySlug(slug: string): Promise<Formatif | null> {
    const snapshot = await getCollection()
      .where("slug", "==", slug)
      .where("status", "==", "PUBLISHED")
      .limit(1)
      .get();

    if (snapshot.empty) return null;

    const doc = snapshot.docs[0];
    return { id: doc.id, ...doc.data() } as Formatif;
  },

  async getById(id: string): Promise<Formatif | null> {
    const doc = await getCollection().doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() } as Formatif;
  },

  async create(data: Omit<Formatif, "id" | "createdAt" | "updatedAt">): Promise<{ id: string; slug: string }> {
    const now = Date.now();
    const slug = generateSlug(data.title);
    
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
      status: data.status || "PUBLISHED",
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await getCollection().add(newData);
    return { id: docRef.id, slug: uniqueSlug };
  },

  async update(id: string, data: Partial<Formatif>): Promise<void> {
    const docRef = getCollection().doc(id);
    const doc = await docRef.get();
    const oldData = doc.data() as Formatif | undefined;

    const updateData: Record<string, unknown> = {
      ...data,
      updatedAt: Date.now()
    };
    await docRef.update(updateData);

    // Hapus gambar lama dari Cloudinary hanya setelah update Firestore berhasil
    if (data.image !== undefined && oldData?.image && data.image !== oldData.image) {
      await deleteImageFromCloudinary(oldData.image);
    }

    if (data.contentImage !== undefined && oldData?.contentImage && data.contentImage !== oldData.contentImage) {
      await deleteImageFromCloudinary(oldData.contentImage);
    }
  },

  async delete(id: string): Promise<void> {
    const docRef = getCollection().doc(id);
    const doc = await docRef.get();
    const data = doc.data() as Formatif | undefined;

    // Hapus dari Firestore terlebih dahulu
    await docRef.delete();

    // Baru hapus gambar dari Cloudinary
    if (data?.image) {
      await deleteImageFromCloudinary(data.image);
    }
    if (data?.contentImage) {
      await deleteImageFromCloudinary(data.contentImage);
    }
  }
};
