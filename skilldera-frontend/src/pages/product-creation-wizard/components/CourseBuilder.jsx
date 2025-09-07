import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CourseBuilder = ({ formData, onFormChange }) => {
  const [newModule, setNewModule] = useState({ title: '', description: '' });
  const [newLesson, setNewLesson] = useState({ title: '', duration: '', moduleId: null });

  const addModule = () => {
    if (!newModule?.title?.trim()) return;

    const module = {
      id: Date.now(),
      title: newModule?.title,
      description: newModule?.description,
      lessons: []
    };

    onFormChange({
      ...formData,
      modules: [...(formData?.modules || []), module]
    });

    setNewModule({ title: '', description: '' });
  };

  const addLesson = (moduleId) => {
    if (!newLesson?.title?.trim()) return;

    const lesson = {
      id: Date.now(),
      title: newLesson?.title,
      duration: newLesson?.duration,
      type: 'video'
    };

    const updatedModules = (formData?.modules || [])?.map(module => {
      if (module.id === moduleId) {
        return {
          ...module,
          lessons: [...module.lessons, lesson]
        };
      }
      return module;
    });

    onFormChange({
      ...formData,
      modules: updatedModules
    });

    setNewLesson({ title: '', duration: '', moduleId: null });
  };

  const removeModule = (moduleId) => {
    const updatedModules = (formData?.modules || [])?.filter(module => module.id !== moduleId);
    onFormChange({ ...formData, modules: updatedModules });
  };

  const removeLesson = (moduleId, lessonId) => {
    const updatedModules = (formData?.modules || [])?.map(module => {
      if (module.id === moduleId) {
        return {
          ...module,
          lessons: module.lessons?.filter(lesson => lesson?.id !== lessonId)
        };
      }
      return module;
    });

    onFormChange({ ...formData, modules: updatedModules });
  };

  const getTotalDuration = () => {
    let total = 0;
    (formData?.modules || [])?.forEach(module => {
      module.lessons?.forEach(lesson => {
        total += parseInt(lesson?.duration) || 0;
      });
    });
    return total;
  };

  const getTotalLessons = () => {
    return (formData?.modules || [])?.reduce((total, module) => total + module.lessons?.length, 0);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Course Curriculum</h2>
        <p className="text-muted-foreground">Structure your course with modules and lessons</p>
      </div>
      {/* Course Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary">{(formData?.modules || [])?.length}</div>
          <div className="text-sm text-muted-foreground">Modules</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary">{getTotalLessons()}</div>
          <div className="text-sm text-muted-foreground">Lessons</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary">{getTotalDuration()}</div>
          <div className="text-sm text-muted-foreground">Minutes</div>
        </div>
      </div>
      {/* Add New Module */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Add New Module</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <Input
            label="Module Title"
            type="text"
            placeholder="e.g., Introduction to React"
            value={newModule?.title}
            onChange={(e) => setNewModule({ ...newModule, title: e?.target?.value })}
          />
          <Input
            label="Module Description"
            type="text"
            placeholder="Brief description of this module"
            value={newModule?.description}
            onChange={(e) => setNewModule({ ...newModule, description: e?.target?.value })}
          />
        </div>
        <Button onClick={addModule} iconName="Plus" iconPosition="left">
          Add Module
        </Button>
      </div>
      {/* Course Modules */}
      <div className="space-y-6">
        {(formData?.modules || [])?.map((module, moduleIndex) => (
          <div key={module.id} className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Module {moduleIndex + 1}: {module.title}
                </h3>
                {module.description && (
                  <p className="text-muted-foreground mt-1">{module.description}</p>
                )}
                <p className="text-sm text-muted-foreground mt-2">
                  {module.lessons?.length} lessons
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeModule(module.id)}
                iconName="Trash2"
              >
                Remove
              </Button>
            </div>

            {/* Module Lessons */}
            <div className="space-y-3 mb-4">
              {module.lessons?.map((lesson, lessonIndex) => (
                <div key={lesson?.id} className="flex items-center justify-between bg-muted rounded-lg p-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="Play" size={16} color="white" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {lessonIndex + 1}. {lesson?.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {lesson?.duration} minutes
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeLesson(module.id, lesson?.id)}
                    iconName="X"
                  />
                </div>
              ))}
            </div>

            {/* Add Lesson to Module */}
            <div className="border-t border-border pt-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-3">
                <div className="lg:col-span-2">
                  <Input
                    label="Lesson Title"
                    type="text"
                    placeholder="e.g., Setting up your development environment"
                    value={newLesson?.moduleId === module.id ? newLesson?.title : ''}
                    onChange={(e) => setNewLesson({ 
                      ...newLesson, 
                      title: e?.target?.value, 
                      moduleId: module.id 
                    })}
                  />
                </div>
                <Input
                  label="Duration (minutes)"
                  type="number"
                  placeholder="15"
                  value={newLesson?.moduleId === module.id ? newLesson?.duration : ''}
                  onChange={(e) => setNewLesson({ 
                    ...newLesson, 
                    duration: e?.target?.value, 
                    moduleId: module.id 
                  })}
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => addLesson(module.id)}
                iconName="Plus"
                iconPosition="left"
              >
                Add Lesson
              </Button>
            </div>
          </div>
        ))}
      </div>
      {(formData?.modules || [])?.length === 0 && (
        <div className="text-center py-12 bg-muted rounded-lg">
          <Icon name="BookOpen" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No modules yet</h3>
          <p className="text-muted-foreground">Start building your course by adding your first module above</p>
        </div>
      )}
    </div>
  );
};

export default CourseBuilder;