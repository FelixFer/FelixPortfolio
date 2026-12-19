import {
  FaEnvelope,
  FaLinkedin,
  FaWhatsapp,
  FaGithub,
  FaInstagram,
} from 'react-icons/fa';
import { IconType } from 'react-icons';

export interface SocialLink {
  link: string;
  logo: IconType;
  label: string;
}

export const social: SocialLink[] = [
  { link: 'mailto:felixfdnd@gmail.com', logo: FaEnvelope, label: 'Email Felix Ferdinand' },
  { link: 'https://www.linkedin.com/in/felix-frdnnd/', logo: FaLinkedin, label: 'LinkedIn' },
  { link: 'https://wa.me/6282371176527', logo: FaWhatsapp, label: 'WhatsApp' },
  { link: 'https://github.com/FelixFer', logo: FaGithub, label: 'GitHub' },
  { link: 'https://www.instagram.com/felferdinand/', logo: FaInstagram, label: 'Instagram' },
];
