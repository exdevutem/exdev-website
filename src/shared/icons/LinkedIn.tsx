import { ReactComponent as LinkedInSVG } from '../../assets/svg/LinkedIn-svgrepo.svg';
type Props = {
  size?: number;
  className?: string;
};
const LinkedInIcon = ({ size = 25, className = 'linkedin-icon' }: Props) => (
  <LinkedInSVG
    className={className}
    width={size}
    height={size}
    
  />
);

export default LinkedInIcon;