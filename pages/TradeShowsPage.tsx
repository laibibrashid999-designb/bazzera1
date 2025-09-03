import React from 'react';
import { MapPinIcon } from '../constants';
import { useTranslations } from '../hooks/useTranslations';

const TradeShowsPage: React.FC = () => {
  const { t } = useTranslations();
  const events = [
    { name: 'HostMilano 2025', date: 'October 17-21, 2025', location: 'Milan, Italy', booth: 'Hall 24, Stand G12' },
    { name: 'World of Coffee Athens', date: 'June 22-24, 2024', location: 'Athens, Greece', booth: 'Booth 3-J40' },
    { name: 'Specialty Coffee Expo', date: 'April 12-14, 2024', location: 'Chicago, USA', booth: 'Booth #1421' },
  ];
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isPastEvent = (dateString: string): boolean => {
    try {
      const parts = dateString.replace(/,/g, '').split(' ');
      const year = parseInt(parts[parts.length - 1]);
      const month = parts[0];
      const dayRange = parts[1];
      const day = parseInt(dayRange.includes('-') ? dayRange.split('-')[1] : dayRange, 10);
      
      if (isNaN(year) || isNaN(day) || !month) return false;

      const eventEndDate = new Date(`${month} ${day}, ${year}`);
      if (isNaN(eventEndDate.getTime())) return false;
      
      return eventEndDate < today;
    } catch (e) {
      return false;
    }
  };

  return (
    <div className="bg-dark-bg pt-24 text-off-white">
      <header className="container mx-auto px-6 text-center py-20">
          <h1 className="font-display text-5xl md:text-6xl font-bold">{t('tradeShowsTitle')} <span className="text-bezzera-red">{t('tradeShowsTitleSpan')}</span></h1>
          <p className="text-xl mt-4 text-medium-gray">{t('tradeShowsSubtitle')}</p>
      </header>

      <section id="tradeshows-content" className="pb-24 bg-charcoal">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-4xl font-bold text-off-white mb-6">{t('ourPresence')}</h2>
          <p className="mb-10 text-lg leading-relaxed text-medium-gray">
            {t('presencePara')}
          </p>

          <div className="space-y-6">
            {events.map((event, index) => (
              <div key={index} className={`bg-charcoal-light p-6 rounded-lg border border-white/10 transition-opacity ${isPastEvent(event.date) ? 'opacity-50' : ''}`}>
                <h3 className="text-xl font-display font-bold text-off-white">{event.name}</h3>
                <div className="text-medium-gray mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                   <div className="flex items-center gap-2">
                     <MapPinIcon className="h-4 w-4" />
                     <span>{event.location}</span>
                   </div>
                   <span>{event.date}</span>
                </div>
                <p className="text-off-white mt-2 font-semibold bg-white/5 inline-block px-3 py-1 rounded-md text-sm">{t('findUsAt')} {event.booth}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TradeShowsPage;
