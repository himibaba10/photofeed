import PhotoDetails from '@/components/PhotoDetails';

const PhotoPage = async ({ params: { id, lang } }) => {
  return <PhotoDetails id={id} lang={lang} />;
};

export default PhotoPage;
