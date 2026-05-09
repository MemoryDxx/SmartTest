import { useState, useEffect } from 'react';

export function useMessages(userId) {
  const [messages, setMessages] = useState([]);
  const storageKey = `exam_proctor_messages_${userId}`;

  useEffect(() => {
    const storedMessages = localStorage.getItem(storageKey);
    if (storedMessages) {
      setMessages(JSON.parse(storedMessages));
    }
  }, [storageKey]);

  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === storageKey && e.newValue) {
        setMessages(JSON.parse(e.newValue));
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [storageKey]);

  const sendMessage = (message) => {
    const newMessage = {
      id: `msg-${Date.now()}`,
      senderId: userId,
      senderName: message.senderName,
      content: message.content,
      timestamp: new Date().toISOString(),
      read: false,
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    localStorage.setItem(storageKey, JSON.stringify(updatedMessages));
    window.dispatchEvent(new Event('storage'));

    return newMessage;
  };

  const markAsRead = (messageId) => {
    const updatedMessages = messages.map((msg) =>
      msg.id === messageId ? { ...msg, read: true } : msg
    );
    setMessages(updatedMessages);
    localStorage.setItem(storageKey, JSON.stringify(updatedMessages));
    window.dispatchEvent(new Event('storage'));
  };

  const getUnreadCount = () => {
    return messages.filter((msg) => !msg.read && msg.senderId !== userId).length;
  };

  return {
    messages,
    sendMessage,
    markAsRead,
    getUnreadCount,
  };
}
