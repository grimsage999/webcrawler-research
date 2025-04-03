import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { AuthProps } from "@/types/common";

interface SourcesProps extends AuthProps {}

const Sources = ({ isLoggedIn = false }: SourcesProps) => {
  return (
    <Layout isLoggedIn={isLoggedIn}>
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Research Sources</h1>
        <p className="mb-8">Browse and manage your research sources.</p>
        
        {/* Placeholder content for the Sources page */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <h3 className="font-semibold text-lg">Source #{item}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Example research source description with details about the content.
              </p>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-xs text-gray-500">Added: Jan {item}, 2023</span>
                <button className="text-webcrawler-primary text-sm hover:underline">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Sources;
