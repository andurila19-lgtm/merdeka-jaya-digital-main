import React from 'react';
import { useLocation } from 'react-router-dom';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

const AdminBreadcrumb: React.FC = () => {
  const location = useLocation();

  // Mapping route ke breadcrumb labels
  const breadcrumbMap: Record<string, string[]> = {
    '/admin/dashboard': ['Home', 'Dashboard'],
    '/admin/products': ['Home', 'Produk'],
    '/admin/orders': ['Home', 'Pesanan'],
    '/admin/users': ['Home', 'Pengguna'],
  };

  const breadcrumbs = breadcrumbMap[location.pathname] || ['Home'];

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {breadcrumbs.map((crumb, index) => (
          <React.Fragment key={index}>
            <BreadcrumbItem>
              {index === breadcrumbs.length - 1 ? (
                <BreadcrumbPage className="text-red-600 font-medium">
                  {crumb}
                </BreadcrumbPage>
              ) : (
                <BreadcrumbLink href="#" className="text-gray-700 hover:text-red-600">
                  {crumb}
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
            {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default AdminBreadcrumb;