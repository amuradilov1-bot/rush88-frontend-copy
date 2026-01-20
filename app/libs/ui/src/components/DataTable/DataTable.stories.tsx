'use client';

import type { Meta, StoryObj } from '@storybook/react';
import type { ColumnDef } from '@tanstack/react-table';
import { DataTable } from './DataTable';
import { useArgs } from '@storybook/preview-api';

type Person = {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  createdAt: string;
};

const columns: ColumnDef<Person>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'role',
    header: 'Role',
    cell: ({ getValue }) => {
      const role = getValue<Person['role']>();
      return <span className="uppercase">{role}</span>;
    },
  },
  {
    accessorKey: 'createdAt',
    header: 'Created',
    cell: ({ getValue }) => {
      const date = new Date(getValue<string>());
      return <span>{date.toLocaleDateString()}</span>;
    },
  },
];

const people: Person[] = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice@example.com',
    role: 'admin',
    createdAt: '2024-06-01T12:00:00.000Z',
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob@example.com',
    role: 'editor',
    createdAt: '2024-06-05T09:30:00.000Z',
  },
  {
    id: 3,
    name: 'Carol Davis',
    email: 'carol@example.com',
    role: 'viewer',
    createdAt: '2024-07-12T18:15:00.000Z',
  },
  {
    id: 4,
    name: 'Daniel Martinez',
    email: 'daniel@example.com',
    role: 'viewer',
    createdAt: '2024-08-03T14:05:00.000Z',
  },
  {
    id: 5,
    name: 'Emma Wilson',
    email: 'emma@example.com',
    role: 'editor',
    createdAt: '2024-08-21T07:45:00.000Z',
  },
];

const manyPeople: Person[] = Array.from({ length: 42 }, (_, i) => {
  const id = i + 1;
  const date = new Date(2024, 0, 1 + i).toISOString();
  const roles: Person['role'][] = ['admin', 'editor', 'viewer'];
  const role: Person['role'] = roles[i % 3];
  return {
    id,
    name: `User ${id}`,
    email: `user${id}@example.com`,
    role,
    createdAt: date,
  };
});

const meta = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'fullscreen',
    docs: { disable: true },
  },
  argTypes: {
    currentPage: {
      control: { type: 'number', min: 1 },
    },
    itemsPerPage: {
      control: { type: 'number', min: 1, step: 1 },
    },
  },
} satisfies Meta<typeof DataTable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  name: 'Basic',
  render: () => (
    <DataTable
      columns={columns}
      data={people}
      totalItems={people.length}
      currentPage={1}
      itemsPerPage={5}
    />
  ),
};

export const Empty: Story = {
  name: 'Empty (no results)',
  render: () => (
    <DataTable
      columns={columns}
      data={[]}
      totalItems={0}
      currentPage={1}
      itemsPerPage={5}
    />
  ),
};

export const Paginated: Story = {
  name: 'Many rows (pagination)',
  args: {
    currentPage: 1,
    itemsPerPage: 10,
  },
  render: () => <PaginatedRender />,
};

const PaginatedRender = () => {
  const [{ currentPage, itemsPerPage }, updateArgs] = useArgs();

  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const pageData = manyPeople.slice(start, end);

  return (
    <DataTable
      columns={columns}
      data={pageData}
      totalItems={manyPeople.length}
      currentPage={currentPage}
      itemsPerPage={itemsPerPage}
      onPageChange={page => updateArgs({ currentPage: page })}
    />
  );
};
