import { Component, OnInit, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TenantDataService } from '../../../services/tenant-data.service';

interface Message {
  id: number;
  sender: 'tenant' | 'landlord';
  text: string;
  timestamp: Date;
  isRead: boolean;
}

interface Conversation {
  id: number;
  participant: string;
  participantAvatar: string;
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  messages: Message[];
}

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.css'],
})
export class MessagesComponent implements OnInit, AfterViewChecked {
  @ViewChild('chatMessagesContainer') private chatContainer!: ElementRef;

  conversations: Conversation[] = [];
  selectedConversation: Conversation | null = null;
  newMessageText = '';
  isLoading = true;
  errorMessage = '';
  currentTenantName = '';

  constructor(private tenantDataService: TenantDataService) {}

  ngOnInit(): void {
    this.loadCurrentUser();
    this.loadConversations();
  }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  loadCurrentUser(): void {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.currentTenantName = user.name || 'Tenant';
  }

  loadConversations(): void {
    this.isLoading = true;
    // Mock data – replace with service call
    try {
      this.conversations = [
        {
          id: 1,
          participant: 'John Landlord',
          participantAvatar:
            'https://ui-avatars.com/api/?name=John+Landlord&background=667eea&color=fff',
          lastMessage: 'Your rent payment for May has been received. Thank you!',
          lastMessageTime: new Date('2025-05-01T14:30:00'),
          unreadCount: 0,
          messages: [
            {
              id: 1,
              sender: 'tenant',
              text: 'Hello, I have a question about the lease renewal.',
              timestamp: new Date('2025-04-28T09:00:00'),
              isRead: true,
            },
            {
              id: 2,
              sender: 'landlord',
              text: 'Sure, the lease ends on May 31. We can discuss renewal next week.',
              timestamp: new Date('2025-04-28T10:15:00'),
              isRead: true,
            },
            {
              id: 3,
              sender: 'tenant',
              text: 'Thank you for the info. I will let you know.',
              timestamp: new Date('2025-04-28T10:20:00'),
              isRead: true,
            },
            {
              id: 4,
              sender: 'landlord',
              text: 'Your rent payment for May has been received. Thank you!',
              timestamp: new Date('2025-05-01T14:30:00'),
              isRead: true,
            },
          ],
        },
        {
          id: 2,
          participant: 'Maintenance Team',
          participantAvatar:
            'https://ui-avatars.com/api/?name=Maintenance+Team&background=38a169&color=fff',
          lastMessage: 'We have scheduled a technician for your AC issue tomorrow at 10 AM.',
          lastMessageTime: new Date('2025-05-02T08:45:00'),
          unreadCount: 1,
          messages: [
            {
              id: 1,
              sender: 'tenant',
              text: 'The AC in the living room is not cooling properly.',
              timestamp: new Date('2025-05-01T16:20:00'),
              isRead: true,
            },
            {
              id: 2,
              sender: 'landlord',
              text: 'I have forwarded your request to maintenance.',
              timestamp: new Date('2025-05-01T17:00:00'),
              isRead: true,
            },
            {
              id: 3,
              sender: 'landlord',
              text: 'We have scheduled a technician for your AC issue tomorrow at 10 AM.',
              timestamp: new Date('2025-05-02T08:45:00'),
              isRead: false,
            },
          ],
        },
      ];
      this.isLoading = false;
      // Select first conversation by default
      if (this.conversations.length > 0) {
        this.selectConversation(this.conversations[0]);
      }
    } catch (err) {
      this.errorMessage = 'Failed to load conversations.';
      this.isLoading = false;
    }
  }

  selectConversation(conversation: Conversation): void {
    this.selectedConversation = conversation;
    // Mark messages as read
    if (conversation.unreadCount > 0) {
      conversation.unreadCount = 0;
      conversation.messages.forEach((msg) => {
        msg.isRead = true;
      });
      // In real app, call service to mark as read
    }
    this.scrollToBottom();
  }

  sendMessage(): void {
    // Guard: ensure a conversation is selected
    if (!this.selectedConversation) return;
    if (!this.newMessageText.trim()) return;

    const newMsg: Message = {
      id: this.selectedConversation.messages.length + 1,
      sender: 'tenant',
      text: this.newMessageText.trim(),
      timestamp: new Date(),
      isRead: true,
    };

    this.selectedConversation.messages.push(newMsg);
    this.selectedConversation.lastMessage = newMsg.text;
    this.selectedConversation.lastMessageTime = newMsg.timestamp;

    this.newMessageText = '';

    // Simulate landlord reply after 2 seconds
    this.simulateLandlordReply();
  }

  simulateLandlordReply(): void {
    // Capture the current conversation because the user might switch during the timeout
    const currentConv = this.selectedConversation;
    if (!currentConv) return;

    setTimeout(() => {
      // Re-check that the current conversation is still the same one and not null
      if (this.selectedConversation !== currentConv) return;
      if (!this.selectedConversation) return;

      const replyMsg: Message = {
        id: this.selectedConversation.messages.length + 1,
        sender: 'landlord',
        text: 'Thanks for your message. I will get back to you shortly.',
        timestamp: new Date(),
        isRead: false,
      };
      this.selectedConversation.messages.push(replyMsg);
      this.selectedConversation.lastMessage = replyMsg.text;
      this.selectedConversation.lastMessageTime = replyMsg.timestamp;
      this.selectedConversation.unreadCount++;
    }, 3000);
  }

  scrollToBottom(): void {
    if (this.chatContainer) {
      try {
        this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
      } catch (err) {}
    }
  }

  formatTime(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 3600 * 24));
    if (days === 0) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (days === 1) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  }
}
