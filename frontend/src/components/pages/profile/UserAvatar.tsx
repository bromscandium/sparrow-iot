'use client';

import { Avatar, SxProps, Theme } from '@mui/material';

type AvatarSize = 'sm' | 'md' | 'lg';

interface UserAvatarProps {
  name: string;
  src?: string;
  size?: AvatarSize;
  showBorder?: boolean;
  sx?: SxProps<Theme>;
}

const sizeMap: Record<AvatarSize, { width: number; height: number; fontSize: number }> = {
  sm: { width: 28, height: 28, fontSize: 14 },
  md: { width: 48, height: 48, fontSize: 20 },
  lg: { width: 88, height: 88, fontSize: 36 },
};

export const UserAvatar = ({
  name,
  src,
  size = 'md',
  showBorder = false,
  sx,
}: UserAvatarProps) => {
  const dimensions = sizeMap[size];

  return (
    <Avatar
      src={src}
      sx={{
        width: dimensions.width,
        height: dimensions.height,
        background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
        fontSize: dimensions.fontSize,
        fontWeight: 700,
        ...(showBorder && { border: '4px solid #fff' }),
        ...sx,
      }}
    >
      {!src && name[0]?.toUpperCase()}
    </Avatar>
  );
};
