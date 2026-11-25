import { ImageResponse } from 'next/og';
import { profileData } from '@/data/profile';

export const alt = `${profileData.displayName} — ${profileData.roleTag}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background:
            'radial-gradient(circle at 82% 24%, rgba(30, 60, 200, 0.58) 0%, rgba(10, 16, 32, 0.92) 48%, #05070D 100%)',
          color: '#F5F7FC',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '10px 20px',
              borderRadius: '999px',
              border: '1px solid rgba(150, 215, 255, 0.32)',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              fontSize: '20px',
              letterSpacing: '0.18em',
              color: '#96D7FF',
            }}
          >
            {profileData.brandMark}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: '20px',
              letterSpacing: '0.16em',
              color: '#9BA7BB',
            }}
          >
            {profileData.roleTag}
          </div>
        </div>

        {/* Center headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: '980px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: '76px',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.04,
              color: '#F5F7FC',
            }}
          >
            {profileData.fullName}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '34px',
              fontWeight: 600,
              lineHeight: 1.25,
              color: '#96D7FF',
            }}
          >
            {profileData.headline}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '24px',
              lineHeight: 1.45,
              color: '#9BA7BB',
              maxWidth: '900px',
            }}
          >
            {profileData.heroIntro}
          </div>
        </div>

        {/* Bottom metadata bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            borderTop: '1px solid rgba(255, 255, 255, 0.14)',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#9BA7BB',
          }}
        >
          <div style={{ display: 'flex' }}>{profileData.education.institution}</div>
          <div style={{ display: 'flex', color: '#F5F7FC' }}>saranshlab.com</div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
