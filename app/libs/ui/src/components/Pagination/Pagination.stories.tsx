import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { useArgs } from '@storybook/preview-api';
import { Pagination } from './Pagination';

type PaginationStoryArgs = React.ComponentProps<typeof Pagination.Root> & {
  currentPage: number;
  totalPages: number;
};

const meta: Meta<PaginationStoryArgs> = {
  title: 'Components/Pagination',
  component: Pagination.Root,
  argTypes: {
    currentPage: {
      control: { type: 'number', min: 1 },
    },
    totalPages: {
      control: { type: 'number', min: 1 },
    },
  },
};

export default meta;
type Story = StoryObj<PaginationStoryArgs>;

export const Default: Story = {
  args: {
    currentPage: 1,
    totalPages: 3,
  },
  render: function Render() {
    const [{ currentPage, totalPages }, updateArgs] = useArgs();

    const handlePageChange = (p: number) => (e: React.MouseEvent) => {
      e.preventDefault();
      updateArgs({ currentPage: p });
    };

    return (
      <Pagination.Root>
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous
              href="#"
              onClick={handlePageChange(Math.max(1, currentPage - 1))}
            />
          </Pagination.Item>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <Pagination.Item key={p}>
              <Pagination.Link
                href="#"
                isActive={currentPage === p}
                onClick={handlePageChange(p)}
              >
                {p}
              </Pagination.Link>
            </Pagination.Item>
          ))}
          <Pagination.Item>
            <Pagination.Next
              href="#"
              onClick={handlePageChange(Math.min(totalPages, currentPage + 1))}
            />
          </Pagination.Item>
        </Pagination.Content>
      </Pagination.Root>
    );
  },
};

export const WithEllipsis: Story = {
  args: {
    currentPage: 5,
    totalPages: 10,
  },
  render: function Render() {
    const [{ currentPage, totalPages }, updateArgs] = useArgs();

    const handlePageChange = (p: number) => (e: React.MouseEvent) => {
      e.preventDefault();
      updateArgs({ currentPage: p });
    };

    return (
      <Pagination.Root>
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous
              href="#"
              onClick={handlePageChange(Math.max(1, currentPage - 1))}
            />
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link
              href="#"
              isActive={currentPage === 1}
              onClick={handlePageChange(1)}
            >
              1
            </Pagination.Link>
          </Pagination.Item>

          {currentPage > 3 && (
            <Pagination.Item>
              <Pagination.Ellipsis />
            </Pagination.Item>
          )}

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter(
              p => p > 1 && p < totalPages && Math.abs(p - currentPage) <= 1,
            )
            .map(p => (
              <Pagination.Item key={p}>
                <Pagination.Link
                  href="#"
                  isActive={currentPage === p}
                  onClick={handlePageChange(p)}
                >
                  {p}
                </Pagination.Link>
              </Pagination.Item>
            ))}

          {currentPage < totalPages - 2 && (
            <Pagination.Item>
              <Pagination.Ellipsis />
            </Pagination.Item>
          )}

          {totalPages > 1 && (
            <Pagination.Item>
              <Pagination.Link
                href="#"
                isActive={currentPage === totalPages}
                onClick={handlePageChange(totalPages)}
              >
                {totalPages}
              </Pagination.Link>
            </Pagination.Item>
          )}
          <Pagination.Item>
            <Pagination.Next
              href="#"
              onClick={handlePageChange(Math.min(totalPages, currentPage + 1))}
            />
          </Pagination.Item>
        </Pagination.Content>
      </Pagination.Root>
    );
  },
};
