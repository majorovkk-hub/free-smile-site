import React from 'react';
import { MessageCircle, Send } from 'lucide-react';

const MessengerWidget = () => {
  const messengers = [
    {
      name: 'Telegram',
      icon: Send,
      link: 'https://t.me/freesmile',
      color: '#0088cc'
    },
    {
      name: 'Viber',
      icon: MessageCircle,
      link: 'viber://chat?number=%2B380671234567',
      color: '#7360f2'
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      link: 'https://wa.me/380671234567',
      color: '#25d366'
    }
  ];

  return (
    <div className="messenger-widget">
      {messengers.map((messenger) => (
        <a
          key={messenger.name}
          href={messenger.link}
          target="_blank"
          rel="noopener noreferrer"
          className="messenger-btn"
          style={{ background: messenger.color }}
          title={messenger.name}
        >
          <messenger.icon size={24} />
        </a>
      ))}
    </div>
  );
};

export default MessengerWidget;