import { requirRole } from '@/lib/core/server';
import React from 'react';

const Layout = async ({ children }: { children: React.ReactNode }) => {
    await requirRole("recruiter")


    return children
};

export default Layout;