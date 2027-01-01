/** @type {import('next').NextConfig} */
const basePath=process.env.NEXT_PUBLIC_BASE_PATH||'';
module.exports={output:'export',basePath,trailingSlash:true,reactStrictMode:false,images:{unoptimized:true}};
