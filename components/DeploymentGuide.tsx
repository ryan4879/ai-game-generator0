
import React from 'react';

interface DeploymentGuideProps {
  guide: string;
}

// Improved markdown to HTML renderer
const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
    const lines = (content || '').split('\n');
    const elements: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeBlockContent: string[] = [];
    let listItems: string[] = [];

    const renderList = () => {
        if (listItems.length > 0) {
            elements.push(
                <ul key={`ul-${elements.length}`} className="list-disc ml-6 rtl:mr-6 my-2 space-y-1">
                    {listItems.map((item, idx) => (
                        <li key={idx}>{item}</li>
                    ))}
                </ul>
            );
            listItems = [];
        }
    };

    lines.forEach((line, index) => {
        if (line.startsWith('```')) {
            renderList(); // Render any pending list before code block
            if (inCodeBlock) {
                elements.push(
                    <pre key={`code-${index}`} className="bg-gray-950 p-4 rounded-md my-4 text-sm overflow-x-auto border border-gray-700">
                        <code>{codeBlockContent.join('\n')}</code>
                    </pre>
                );
                codeBlockContent = [];
            }
            inCodeBlock = !inCodeBlock;
            return;
        }

        if (inCodeBlock) {
            codeBlockContent.push(line);
            return;
        }
        
        if (!line.startsWith('* ')) {
            renderList(); // Render list when it's broken by another element
        }

        if (line.startsWith('### ')) {
            elements.push(<h3 key={index} className="text-xl font-bold mt-4 mb-2 text-indigo-300">{line.substring(4)}</h3>);
        } else if (line.startsWith('## ')) {
            elements.push(<h2 key={index} className="text-2xl font-bold mt-6 mb-3 border-b border-gray-600 pb-2 text-purple-300">{line.substring(3)}</h2>);
        } else if (line.startsWith('# ')) {
            elements.push(<h1 key={index} className="text-3xl font-bold mt-8 mb-4 border-b-2 border-gray-500 pb-3 text-purple-200">{line.substring(2)}</h1>);
        } else if (line.startsWith('* ')) {
            listItems.push(line.substring(2));
        } else if (line.trim() === '') {
            // Intentionally do nothing for empty lines to let block element margins handle spacing.
        } else {
            elements.push(<p key={index} className="my-2 leading-relaxed">{line}</p>);
        }
    });

    renderList(); // Render any remaining list items at the end

    if (inCodeBlock && codeBlockContent.length > 0) {
         elements.push(
             <pre key="code-final" className="bg-gray-950 p-4 rounded-md my-4 text-sm overflow-x-auto border border-gray-700">
                 <code>{codeBlockContent.join('\n')}</code>
            </pre>
        );
    }

    return <>{elements}</>;
};

const DeploymentGuide: React.FC<DeploymentGuideProps> = ({ guide }) => {
  return (
    <div className="p-6 sm:p-8 bg-gray-900 text-gray-300 h-full overflow-y-auto">
      <div className="prose prose-invert prose-stone max-w-none">
        <MarkdownRenderer content={guide} />
      </div>
    </div>
  );
};

export default DeploymentGuide;
