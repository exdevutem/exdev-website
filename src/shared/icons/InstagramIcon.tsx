import { ReactComponent as InstagramSVG } from '../../assets/svg/instagram-icon.svg';
type Props = {
  size?: number;
  className?: string;
};
const InstagramIcon = ({ size = 25, className = 'instagram-icon' }: Props) => (
  <InstagramSVG
    className={className}
    width={size}
    height={size}
  />
);

export default InstagramIcon;