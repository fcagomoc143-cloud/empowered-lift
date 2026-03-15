import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import { Settings, PlusCircle, GripVertical, Save, RotateCcw } from 'lucide-react';
import { useAccessibility } from '@/lib/AccessibilityContext';

// Define the available widgets for the dashboard
interface Widget {
  id: string;
  title: string;
  description: string;
  category: 'health' | 'safety' | 'activity';
  enabled: boolean;
  size: 'small' | 'medium' | 'large';
}

const DEFAULT_WIDGETS: Widget[] = [
  {
    id: 'heart-rate',
    title: 'Heart Rate',
    description: 'Monitor your heart rate in real-time',
    category: 'health',
    enabled: true,
    size: 'medium'
  },
  {
    id: 'step-count',
    title: 'Step Count',
    description: 'Track your daily steps',
    category: 'activity',
    enabled: true,
    size: 'small'
  },
  {
    id: 'temperature',
    title: 'Body Temperature',
    description: 'Monitor your body temperature',
    category: 'health',
    enabled: true,
    size: 'small'
  },
  {
    id: 'sweat-level',
    title: 'Sweat Level',
    description: 'Track perspiration levels',
    category: 'health',
    enabled: true,
    size: 'small'
  },
  {
    id: 'safety-map',
    title: 'Safety Map',
    description: 'View nearby safety reports',
    category: 'safety',
    enabled: true,
    size: 'large'
  },
  {
    id: 'bra-tension',
    title: 'Bra Tension',
    description: 'Monitor tension across shoulders and band',
    category: 'health',
    enabled: true,
    size: 'medium'
  },
  {
    id: 'safety-alerts',
    title: 'Safety Alerts',
    description: 'Recent alerts in your area',
    category: 'safety',
    enabled: true,
    size: 'medium'
  },
  {
    id: 'breast-sway',
    title: 'Breast Sway Metrics',
    description: 'Track movement during activities',
    category: 'health',
    enabled: false,
    size: 'medium'
  },
  {
    id: 'emotional-health',
    title: 'Emotional Health',
    description: 'Track your emotional well-being',
    category: 'health',
    enabled: false,
    size: 'medium'
  },
  {
    id: 'camera-feed',
    title: 'Camera Feed',
    description: 'View your EYES ON camera feed',
    category: 'safety',
    enabled: false,
    size: 'large'
  }
];

const PersonalizedDashboard: React.FC = () => {
  const { highContrastMode } = useAccessibility();
  const [editMode, setEditMode] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [widgets, setWidgets] = useState<Widget[]>(DEFAULT_WIDGETS);
  const [layout, setLayout] = useState<string[]>(
    DEFAULT_WIDGETS.filter(w => w.enabled).map(w => w.id)
  );

  // Filter widgets based on the active tab
  const filteredWidgets = widgets.filter(widget => 
    activeTab === 'all' || widget.category === activeTab
  );

  // Handle widget toggle
  const toggleWidget = (id: string) => {
    setWidgets(widgets.map(widget => 
      widget.id === id ? { ...widget, enabled: !widget.enabled } : widget
    ));
    
    // Update layout
    if (widgets.find(w => w.id === id)?.enabled) {
      // Remove from layout if it was enabled
      setLayout(layout.filter(widgetId => widgetId !== id));
    } else {
      // Add to layout if it was disabled
      setLayout([...layout, id]);
    }
  };

  // Handle drag end event
  const handleDragEnd = (result: any) => {
    if (!result.destination) return;
    
    const items = Array.from(layout);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    
    setLayout(items);
  };

  // Reset to default layout
  const resetToDefault = () => {
    setWidgets(DEFAULT_WIDGETS);
    setLayout(DEFAULT_WIDGETS.filter(w => w.enabled).map(w => w.id));
  };

  // Save the current layout
  const saveLayout = () => {
    // In a real app, this would save to user preferences in the backend
    setEditMode(false);
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Personalized Dashboard</h1>
        <Button 
          variant={editMode ? "default" : "outline"}
          onClick={() => setEditMode(!editMode)}
          className={editMode ? (highContrastMode ? "bg-blue-700 text-white" : "") : ""}
        >
          <Settings className="mr-2 h-4 w-4" />
          {editMode ? "Exit Customization" : "Customize Dashboard"}
        </Button>
      </div>

      {editMode ? (
        <div>
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Dashboard Customization</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="all" onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="all">All Widgets</TabsTrigger>
                  <TabsTrigger value="health">Health</TabsTrigger>
                  <TabsTrigger value="activity">Activity</TabsTrigger>
                  <TabsTrigger value="safety">Safety</TabsTrigger>
                </TabsList>
                
                <div className="mt-6">
                  <h3 className="text-sm font-medium mb-3">Available Widgets</h3>
                  <div className="space-y-3">
                    {filteredWidgets.map((widget) => (
                      <div key={widget.id} className="flex items-start space-x-3 p-3 border rounded-md">
                        <Checkbox 
                          id={`widget-${widget.id}`} 
                          checked={widget.enabled} 
                          onCheckedChange={() => toggleWidget(widget.id)}
                        />
                        <div className="flex-1">
                          <Label 
                            htmlFor={`widget-${widget.id}`}
                            className="font-medium cursor-pointer"
                          >
                            {widget.title}
                          </Label>
                          <p className="text-xs text-gray-500">{widget.description}</p>
                          <div className="mt-1">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${
                              widget.category === 'health' ? 'bg-blue-100 text-blue-800' :
                              widget.category === 'safety' ? 'bg-red-100 text-red-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {widget.category.charAt(0).toUpperCase() + widget.category.slice(1)}
                            </span>
                            <span className="ml-2 text-xs text-gray-500">
                              {widget.size.charAt(0).toUpperCase() + widget.size.slice(1)} size
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Tabs>
              
              <div className="mt-6">
                <h3 className="text-sm font-medium mb-3">Layout Preview</h3>
                <div className="border rounded-md p-4 bg-gray-50">
                  <DragDropContext onDragEnd={handleDragEnd}>
                    <Droppable droppableId="widgets">
                      {(provided) => (
                        <div
                          {...provided.droppableProps}
                          ref={provided.innerRef}
                          className="space-y-2"
                        >
                          {layout.map((widgetId, index) => {
                            const widget = widgets.find(w => w.id === widgetId && w.enabled);
                            if (!widget) return null;
                            
                            return (
                              <Draggable key={widget.id} draggableId={widget.id} index={index}>
                                {(provided) => (
                                  <div
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    className={`p-3 rounded-md border border-dashed flex items-center ${
                                      widget.category === 'health' ? 'border-blue-300 bg-blue-50' :
                                      widget.category === 'safety' ? 'border-red-300 bg-red-50' :
                                      'border-green-300 bg-green-50'
                                    }`}
                                  >
                                    <div {...provided.dragHandleProps} className="mr-2">
                                      <GripVertical className="h-4 w-4 text-gray-400" />
                                    </div>
                                    <div className="flex-1">
                                      <div className="font-medium text-sm">{widget.title}</div>
                                      <div className="text-xs text-gray-500">{widget.size} widget</div>
                                    </div>
                                  </div>
                                )}
                              </Draggable>
                            );
                          })}
                          {provided.placeholder}
                          
                          {layout.length === 0 && (
                            <div className="text-center py-8 text-gray-500">
                              <p>No widgets selected. Enable some widgets to create your dashboard.</p>
                            </div>
                          )}
                        </div>
                      )}
                    </Droppable>
                  </DragDropContext>
                </div>
              </div>
              
              <div className="mt-6 flex justify-between">
                <Button variant="outline" onClick={resetToDefault}>
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset to Default
                </Button>
                <Button onClick={saveLayout}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Layout
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {layout.map(widgetId => {
              const widget = widgets.find(w => w.id === widgetId);
              if (!widget) return null;
              
              return (
                <Card 
                  key={widget.id} 
                  className={`${
                    widget.size === 'large' ? 'md:col-span-2 lg:col-span-3' : 
                    widget.size === 'medium' ? 'lg:col-span-2' : ''
                  }`}
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-md">{widget.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-40 flex items-center justify-center border-2 border-dashed rounded-md">
                      <p className="text-gray-500">Widget content will appear here</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
            
            {layout.length === 0 && (
              <div className="col-span-full text-center py-12 border rounded-md">
                <p className="text-gray-500 mb-4">Your dashboard is empty. Add some widgets to get started.</p>
                <Button onClick={() => setEditMode(true)}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Widgets
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonalizedDashboard;