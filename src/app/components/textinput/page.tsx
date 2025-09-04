'use client';

import React, { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Card from '@/components/ui/Card';
import TextInput from '@/components/ui/TextInput';
import Button from '@/components/ui/Button';

export default function TextInputPage() {
  const [value, setValue] = useState('');
  
  return (
    <MainLayout title="Text Input Component">
      <div className="max-w-4xl mx-auto">
        <Card className="p-6 mb-6">
          <h1 className="text-2xl font-bold mb-6">Text Input Component</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h2 className="text-lg font-medium mb-4">Normal State</h2>
              <TextInput
                label="Label"
                placeholder="Input Name"
                helperText="Helper text for detail information"
                fullWidth
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
            </div>
            
            <div>
              <h2 className="text-lg font-medium mb-4">Disabled State</h2>
              <TextInput
                label="Label"
                placeholder="Input Name"
                helperText="Helper text for detail information"
                disabled
                fullWidth
                value="Disabled input"
              />
            </div>
            
            <div>
              <h2 className="text-lg font-medium mb-4">Error State</h2>
              <TextInput
                label="Label"
                placeholder="Input Name"
                helperText="Helper text for detail information"
                error
                errorText="Helper text for detail information"
                fullWidth
                value="Error input"
                onChange={(e) => setValue(e.target.value)}
              />
            </div>
            
            <div>
              <h2 className="text-lg font-medium mb-4">Focus State (Click to focus)</h2>
              <TextInput
                label="Label"
                placeholder="Input Name"
                helperText="Helper text for detail information"
                fullWidth
              />
            </div>
          </div>
          
          <h2 className="text-lg font-medium mb-4">Usage Example</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <TextInput
                label="Name"
                placeholder="Enter your name"
                helperText="Your full name as it appears on your ID"
                fullWidth
              />
            </div>
            
            <div>
              <TextInput
                label="Email"
                type="email"
                placeholder="Enter your email"
                helperText="We'll never share your email with anyone else"
                fullWidth
              />
            </div>
            
            <div>
              <TextInput
                label="Password"
                type="password"
                placeholder="Enter your password"
                helperText="Password must be at least 8 characters"
                fullWidth
              />
            </div>
            
            <div>
              <TextInput
                label="Phone Number"
                type="tel"
                placeholder="Enter your phone number"
                helperText="Format: +62-XXX-XXXX-XXXX"
                fullWidth
              />
            </div>
          </div>
          
          <div className="mt-6">
            <Button variant="primary">Submit</Button>
          </div>
        </Card>
        
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Documentation</h2>
          
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-2">Props</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Prop</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Type</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Default</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-2 text-sm">label</td>
                    <td className="px-4 py-2 text-sm">string</td>
                    <td className="px-4 py-2 text-sm">undefined</td>
                    <td className="px-4 py-2 text-sm">Label text displayed above the input</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-sm">helperText</td>
                    <td className="px-4 py-2 text-sm">string</td>
                    <td className="px-4 py-2 text-sm">undefined</td>
                    <td className="px-4 py-2 text-sm">Helper text displayed below the input</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-sm">error</td>
                    <td className="px-4 py-2 text-sm">boolean</td>
                    <td className="px-4 py-2 text-sm">false</td>
                    <td className="px-4 py-2 text-sm">Whether the input has an error</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-sm">errorText</td>
                    <td className="px-4 py-2 text-sm">string</td>
                    <td className="px-4 py-2 text-sm">undefined</td>
                    <td className="px-4 py-2 text-sm">Error message displayed when error is true</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-sm">fullWidth</td>
                    <td className="px-4 py-2 text-sm">boolean</td>
                    <td className="px-4 py-2 text-sm">false</td>
                    <td className="px-4 py-2 text-sm">Whether the input should take up the full width</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-sm">className</td>
                    <td className="px-4 py-2 text-sm">string</td>
                    <td className="px-4 py-2 text-sm">''</td>
                    <td className="px-4 py-2 text-sm">Additional classes for the container</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-sm">inputClassName</td>
                    <td className="px-4 py-2 text-sm">string</td>
                    <td className="px-4 py-2 text-sm">''</td>
                    <td className="px-4 py-2 text-sm">Additional classes for the input element</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-sm">labelClassName</td>
                    <td className="px-4 py-2 text-sm">string</td>
                    <td className="px-4 py-2 text-sm">''</td>
                    <td className="px-4 py-2 text-sm">Additional classes for the label</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-sm">helperTextClassName</td>
                    <td className="px-4 py-2 text-sm">string</td>
                    <td className="px-4 py-2 text-sm">''</td>
                    <td className="px-4 py-2 text-sm">Additional classes for the helper text</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-2">Usage</h3>
            <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto">
              <code>{`import TextInput from '@/components/ui/TextInput';

// Basic usage
<TextInput 
  label="Name" 
  placeholder="Enter your name" 
  helperText="Your full name" 
/>

// With error state
<TextInput 
  label="Email" 
  placeholder="Enter your email" 
  error={!isValidEmail} 
  errorText="Please enter a valid email" 
/>

// Disabled state
<TextInput 
  label="Username" 
  placeholder="Enter username" 
  disabled 
/>

// Full width
<TextInput 
  label="Address" 
  placeholder="Enter your address" 
  fullWidth 
/>`}</code>
            </pre>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}