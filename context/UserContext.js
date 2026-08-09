import {
  addDoc,
  collection,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  Timestamp,
  where,
} from "firebase/firestore";
import { createContext, useContext, useState } from "react";

import { db, usersRef } from "../firebaseConfig";

export const UserContext = createContext(null);

export const UserContextProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getUserList = async (userId) => {
    if (!userId) return;

    try {
      setLoading(true);
      setError(null);

      const q = query(usersRef, where("userId", "!=", userId));

      const querySnapshot = await getDocs(q);

      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setUsers(data);

      return data;
    } catch (error) {
      console.error("Error fetching users:", error);
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  // Create chat room if it doesn't exist
  const createRoomIfNotExist = async (roomId) => {
    try {
      const roomRef = doc(db, "rooms", roomId);

      await setDoc(
        roomRef,
        {
          roomId,
          createdAt: Timestamp.fromDate(new Date()),
        },
        {
          merge: true,
        },
      );

      return roomId;
    } catch (error) {
      console.error("Error creating chat room:", error);
      setError(error);
    }
  };

  // Send message
  const sendMessage = async ({
    roomId,
    userId,
    text,
    profileUrl,
    senderName,
  }) => {
    if (!roomId || !userId || !text?.trim()) {
      return;
    }

    try {
      const roomRef = doc(db, "rooms", roomId);

      const messageRef = collection(roomRef, "messages");

      const newDoc = await addDoc(messageRef, {
        userId,
        text: text.trim(),
        profileUrl: profileUrl || null,
        senderName: senderName || "",
        createdAt: Timestamp.fromDate(new Date()),
      });

      return newDoc.id;
    } catch (error) {
      console.error("Error sending message:", error);
      setError(error);
      throw error;
    }
  };

  const getUserMessage = (roomId) => {
    if (!roomId) return;

    try {
      const roomRef = doc(db, "rooms", roomId);
      const messagesRef = collection(roomRef, "messages");
      const q = query(messagesRef, orderBy("createdAt", "asc"));

      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const allMessages = snapshot.docs.map((doc) => {
            const data = doc.data();

            return {
              id: doc.id,
              ...data,
              createdAt: data.createdAt?.toDate
                ? data.createdAt.toDate()
                : null,
            };
          });

          setMessages(allMessages);
        },
        (error) => {
          console.error("Error listening to messages:", error);
          setError(error);
        },
      );

      return unsubscribe;
    } catch (error) {
      console.error("Error getting messages:", error);
      setError(error);
    }
  };

  const props = {
    users,
    loading,
    error,
    messages,
    setMessages,
    getUserList,
    createRoomIfNotExist,
    sendMessage,
    getUserMessage,
  };

  return <UserContext.Provider value={props}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUser must be used within a UserContextProvider");
  }

  return context;
};
