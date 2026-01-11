'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { User, Mail, Phone, MapPin, Save, Camera } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import { ABUJA_LOCATIONS } from '@/lib/data/locations';

export default function ProfilePage() {
    const { user, updateUserProfile } = useAuth();
    const { success, error: showError } = useToast();
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        phone: user?.phone || '',
        location: user?.location || '',
    });

    const locationOptions = ABUJA_LOCATIONS.map((loc) => ({
        value: loc.id,
        label: `${loc.name} (${loc.area})`,
    }));

    const handleSave = async () => {
        try {
            setIsSaving(true);
            await updateUserProfile(formData);
            success('Profile Updated', 'Your profile has been updated successfully.');
            setIsEditing(false);
        } catch (err) {
            showError('Update Failed', 'Could not update your profile. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="space-y-6 max-w-2xl">
            <div>
                <h1 className="text-3xl font-bold">My Profile</h1>
                <p className="text-muted-foreground mt-1">
                    Manage your account information
                </p>
            </div>

            {/* Profile Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Account Information</CardTitle>
                            {!isEditing && (
                                <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                                    Edit Profile
                                </Button>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {/* Avatar */}
                        <div className="flex items-center gap-4">
                            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                                <span className="text-3xl font-bold text-white">
                                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                                </span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">{user?.name || 'User'}</h3>
                                <p className="text-muted-foreground">{user?.email}</p>
                            </div>
                        </div>

                        {/* Form Fields */}
                        {isEditing ? (
                            <div className="space-y-4">
                                <Input
                                    label="Full Name"
                                    icon={<User className="h-5 w-5" />}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />

                                <Input
                                    label="Email"
                                    icon={<Mail className="h-5 w-5" />}
                                    value={user?.email || ''}
                                    disabled
                                    hint="Email cannot be changed"
                                />

                                <Input
                                    label="Phone Number"
                                    icon={<Phone className="h-5 w-5" />}
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    placeholder="0801 234 5678"
                                />

                                <Select
                                    label="Preferred Location"
                                    options={locationOptions}
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                />

                                <div className="flex gap-3 pt-4">
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            setIsEditing(false);
                                            setFormData({
                                                name: user?.name || '',
                                                phone: user?.phone || '',
                                                location: user?.location || '',
                                            });
                                        }}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        onClick={handleSave}
                                        loading={isSaving}
                                        icon={<Save className="h-4 w-4" />}
                                    >
                                        Save Changes
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
                                    <User className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Full Name</p>
                                        <p className="font-medium">{user?.name || 'Not set'}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
                                    <Mail className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Email</p>
                                        <p className="font-medium">{user?.email}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
                                    <Phone className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Phone Number</p>
                                        <p className="font-medium">{user?.phone || 'Not set'}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
                                    <MapPin className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Preferred Location</p>
                                        <p className="font-medium">
                                            {locationOptions.find(l => l.value === user?.location)?.label || 'Not set'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </motion.div>

            {/* Account Info */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <Card>
                    <CardHeader>
                        <CardTitle>Account Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex justify-between py-2 border-b border-border">
                            <span className="text-muted-foreground">Member Since</span>
                            <span className="font-medium">
                                {user?.createdAt?.toLocaleDateString('en-US', {
                                    month: 'long',
                                    year: 'numeric',
                                }) || 'Recently'}
                            </span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-border">
                            <span className="text-muted-foreground">Account Type</span>
                            <span className="font-medium capitalize">{user?.role || 'User'}</span>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
