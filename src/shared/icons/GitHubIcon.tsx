import { ReactComponent as GitHubSVG } from '../../assets/svg/Github-svgrepo.svg';

type Props = {
  size?: number;
  className?: string;
};

const GitHubIcon = ({ size = 25, className = 'github-icon' }: Props) => (
  <GitHubSVG
    className={className}
    width={size}
    height={size}
  />
);

export default GitHubIcon;