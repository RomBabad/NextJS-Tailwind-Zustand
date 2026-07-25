import { serverMetadata } from '@/shared/config/seo';
import { UserAddFormWidget } from '@/widgets/user/user-add-form';
import { UserListWidget } from '@/widgets/user/user-list';

export const metadata = serverMetadata({
  title: 'My Site',
  description: 'My Site — description',
});

export default function User() {
  return (
    <>
      <UserAddFormWidget />
      <UserListWidget />;
    </>
  );
}
