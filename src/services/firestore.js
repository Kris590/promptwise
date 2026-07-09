import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  query,
  where,
  orderBy,
} from "firebase/firestore";

import { db } from "../firebase";

export async function savePrompt(userId, model, prompt, optimized) {
  await addDoc(collection(db, "prompts"), {
    userId,
    model,
    prompt,
    optimized,
    favorite: false,
    createdAt: new Date(),
  });
}

export async function getPromptHistory(userId) {
  const q = query(
    collection(db, "prompts"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
}

export async function deletePrompt(id) {
  await deleteDoc(doc(db, "prompts", id));
}

export async function toggleFavorite(id, value) {
  await updateDoc(doc(db, "prompts", id), {
    favorite: value,
  });
}