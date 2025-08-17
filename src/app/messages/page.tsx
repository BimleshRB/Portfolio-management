'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useNotifications } from '@/components/notification-provider'

type Message = {
  id: string
  sender: string
  content: string
  timestamp: string
}

type Conversation = {
  id: string
  participant: string
  lastMessage: string
  avatar: string
}

export default function Messages() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const { addNotification } = useNotifications()

  useEffect(() => {
    fetchConversations()
  }, [])

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation)
    }
  }, [selectedConversation])

  const fetchConversations = async () => {
    try {
      const response = await fetch('/api/conversations')
      const data = await response.json()
      setConversations(data)
    } catch (error) {
      console.error('Error fetching conversations:', error)
      addNotification({ message: 'Failed to fetch conversations', type: 'error' })
    }
  }

  const fetchMessages = async (conversationId: string) => {
    try {
      const response = await fetch(`/api/messages?conversationId=${conversationId}`)
      const data = await response.json()
      setMessages(data)
    } catch (error) {
      console.error('Error fetching messages:', error)
      addNotification({ message: 'Failed to fetch messages', type: 'error' })
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedConversation || !newMessage.trim()) return

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId: selectedConversation,
          content: newMessage,
        }),
      })
      const sentMessage = await response.json()
      setMessages([...messages, sentMessage])
      setNewMessage('')
    } catch (error) {
      console.error('Error sending message:', error)
      addNotification({ message: 'Failed to send message', type: 'error' })
    }
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] gap-4">
      <Card className="w-1/3">
        <CardHeader>
          <CardTitle>Conversations</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[calc(100vh-12rem)]">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`flex items-center space-x-4 p-2 hover:bg-gray-100 cursor-pointer ${
                  selectedConversation === conversation.id ? 'bg-gray-100' : ''
                }`}
                onClick={() => setSelectedConversation(conversation.id)}
              >
                <Avatar>
                  <AvatarImage src={conversation.avatar} />
                  <AvatarFallback>{conversation.participant[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium leading-none">{conversation.participant}</p>
                  <p className="text-sm text-muted-foreground">{conversation.lastMessage}</p>
                </div>
              </div>
            ))}
          </ScrollArea>
        </CardContent>
      </Card>
      <Card className="flex-1">
        <CardHeader>
          <CardTitle>{selectedConversation ? conversations.find(c => c.id === selectedConversation)?.participant : 'Select a conversation'}</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[calc(100vh-16rem)]">
            {messages.map((message) => (
              <div key={message.id} className={`mb-4 ${message.sender === 'You' ? 'text-right' : ''}`}>
                <p className="text-sm font-medium">{message.sender}</p>
                <p className="text-sm">{message.content}</p>
                <p className="text-xs text-muted-foreground">{message.timestamp}</p>
              </div>
            ))}
          </ScrollArea>
        </CardContent>
        <CardFooter>
          <form onSubmit={handleSendMessage} className="flex w-full space-x-2">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1"
            />
            <Button type="submit">Send</Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  )
}

