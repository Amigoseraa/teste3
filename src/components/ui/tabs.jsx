import * as React from "react";
import { cn } from "@/lib/utils";

const Tabs = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("w-full", className)}
    {...props}
  />
));
Tabs.displayName = "Tabs";

const TabsList = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "inline-flex h-10 items-center justify-center rounded-md bg-gray-100 p-1 text-gray-500",
      className
    )}
    {...props}
  />
));
TabsList.displayName = "TabsList";

const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => (
  <button
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm",
      className
    )}
    {...props}
  />
));
TabsTrigger.displayName = "TabsTrigger";

const TabsContent = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "mt-2 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2",
      className
    )}
    {...props}
  />
));
TabsContent.displayName = "TabsContent";

const TabsProvider = ({ children, defaultValue }) => {
  const [activeTab, setActiveTab] = React.useState(defaultValue);

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </TabsContext.Provider>
  );
};

const TabsContext = React.createContext();

const useTabsContext = () => {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error("Tabs components must be used within TabsProvider");
  }
  return context;
};

// Wrapper component
const TabsWrapper = ({ children, defaultValue, ...props }) => {
  const [activeTab, setActiveTab] = React.useState(defaultValue);

  const tabsContextValue = React.useMemo(
    () => ({ activeTab, setActiveTab }),
    [activeTab]
  );

  return (
    <TabsContext.Provider value={tabsContextValue}>
      <Tabs {...props}>{children}</Tabs>
    </TabsContext.Provider>
  );
};

// Override components to use context
const TabsTriggerWithContext = React.forwardRef(({ value, children, ...props }, ref) => {
  const { activeTab, setActiveTab } = useTabsContext();
  const isActive = activeTab === value;

  return (
    <TabsTrigger
      ref={ref}
      data-state={isActive ? "active" : "inactive"}
      onClick={() => setActiveTab(value)}
      {...props}
    >
      {children}
    </TabsTrigger>
  );
});
TabsTriggerWithContext.displayName = "TabsTriggerWithContext";

const TabsContentWithContext = React.forwardRef(({ value, children, ...props }, ref) => {
  const { activeTab } = useTabsContext();
  if (activeTab !== value) return null;

  return (
    <TabsContent ref={ref} {...props}>
      {children}
    </TabsContent>
  );
});
TabsContentWithContext.displayName = "TabsContentWithContext";

export { 
  TabsWrapper as Tabs, 
  TabsList, 
  TabsTriggerWithContext as TabsTrigger, 
  TabsContentWithContext as TabsContent 
};