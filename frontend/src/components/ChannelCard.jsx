import { motion } from 'framer-motion';

export default function ChannelCard({ channel, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ 
        scale: 1.05, 
        rotateY: 5,
        boxShadow: '0 20px 40px rgba(102, 126, 234, 0.3)'
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={() => onClick(channel)}
      className="card-hover glass"
      style={{
        background: 'rgba(255, 255, 255, 0.08)',
        borderRadius: '24px',
        padding: '24px',
        cursor: 'pointer',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Gradient overlay on hover */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
        opacity: 0,
        transition: 'opacity 0.3s ease'
      }} />

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        {/* Channel Logo */}
        <div style={{
          position: 'relative',
          width: '100%',
          paddingBottom: '100%',
          borderRadius: '16px',
          overflow: 'hidden',
          background: 'rgba(0, 0, 0, 0.3)'
        }}>
          <img
            src={channel.logo}
            alt={channel.name}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '80%',
              height: '80%',
              objectFit: 'contain',
              borderRadius: '12px'
            }}
          />
          
          {/* Live Badge */}
          {channel.isLive && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="live-badge"
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                zIndex: 10
              }}
            >
              <span className="live-dot" />
              LIVE
            </motion.div>
          )}
        </div>

        {/* Channel Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '700',
            color: 'white'
          }}>
            {channel.name}
          </h3>
          
          <p style={{
            fontSize: '13px',
            color: 'rgba(255, 255, 255, 0.6)',
            lineHeight: '1.5'
          }}>
            {channel.description}
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '8px'
          }}>
            <span style={{
              fontSize: '12px',
              color: 'rgba(255, 255, 255, 0.5)',
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '4px 12px',
              borderRadius: '20px'
            }}>
              {channel.category}
            </span>
            
            {channel.viewers > 0 && (
              <span style={{
                fontSize: '12px',
                color: 'rgba(255, 255, 255, 0.5)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                👁️ {channel.viewers.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        {/* Play Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          style={{
            width: '100%',
            padding: '12px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '12px',
            color: 'white',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginTop: '8px'
          }}
        >
          <span>▶</span> Watch Now
        </motion.button>
      </div>
    </motion.div>
  );
}
