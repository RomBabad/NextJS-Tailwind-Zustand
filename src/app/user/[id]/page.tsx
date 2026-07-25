import { UserDetailWidget } from '@/widgets/user/user-detail';

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function UserDetail({ params }: Props) {
  const { id } = await params;

  return <UserDetailWidget id={id} />;
}
