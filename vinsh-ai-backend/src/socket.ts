// src/socket.ts
import { Server, Socket } from 'socket.io';
import Message from './models/message.model';

export const initializeSocket = (io: Server) => {
  io.on('connection', (socket: Socket) => {
    console.log(`🔌 New client connected: ${socket.id}`);

    // --- Handle joining a room ---
    socket.on('joinRoom', (roomName: string) => {
      socket.join(roomName);
      console.log(`${socket.id} joined room: ${roomName}`);
    });

    // --- Handle sending a message ---
    socket.on('sendMessage', async (data) => {
      const { room, content, senderId } = data;

      try {
        // 1. Save the message to the database
        const message = await Message.create({
          room,
          content,
          sender: senderId,
        });

        // 2. Populate sender info to broadcast
        const populatedMessage = await message.populate('sender', 'name');

        // 3. Broadcast the new message to all clients in the room
        io.to(room).emit('newMessage', populatedMessage);

      } catch (error) {
        console.error('Error handling message:', error);
      }
    });

    // --- Handle disconnection ---
    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
};