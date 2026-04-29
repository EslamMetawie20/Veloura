import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { invites } from '../data/invites';
import { templates } from '../templates';

export const InvitationLoader: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  
  if (!slug || !invites[slug]) {
    return <NotFound />;
  }

  const config = invites[slug];
  
  React.useEffect(() => {
    if (config) {
      document.title = `${config.couple.displayName.en} | Wedding Invitation`;
    }
  }, [config]);

  const TemplateComponent = templates[config.template];

  if (!TemplateComponent) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center p-8 text-center">
      Template "{config.template}" not found.
    </div>;
  }

  return <TemplateComponent config={config} />;
};

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#2D0A14] text-[#D4AF37] flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-6xl font-english-heading italic mb-4">Invitation Not Found</h1>
      <p className="text-xl text-[#FFF8F3]/60 max-w-md">
        The wedding invitation you are looking for does not exist or has been moved.
      </p>
      <div className="mt-8">
        <div className="h-[1px] w-20 bg-[#D4AF37]/20 mx-auto mb-4" />
        <p className="text-[#D4AF37]/30 text-sm tracking-[0.4em] uppercase">Veloura</p>
      </div>
    </div>
  );
};
