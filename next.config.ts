import type {NextConfig} from "next";

const nextConfig: NextConfig = {
    output: 'standalone',
    typescript: {
        ignoreBuildErrors: false,
    },
    poweredByHeader: false,
};

export default nextConfig;
