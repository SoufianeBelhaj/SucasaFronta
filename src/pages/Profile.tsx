import React, { useState } from 'react';
import { User, Mail, Phone, Globe, Shield, Edit, Save, X } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useAuth from '../auth/useAuth.ts';
import { UtilisateurService } from '../api/UtilisateurService';
import { UtilisateurInfosQuery } from '../queries/UtilisateurInfoQuery';
import styles from "./styles/profile.module.css";
import type {Utilisateur} from "../types/Utilisateur.ts";

const Profile: React.FC = () => {
    const queryClient = useQueryClient();
    const { user: authUser } = useAuth() || {};

    // Fetch user data using React Query
    const { data: user, isLoading } = useQuery(UtilisateurInfosQuery());

    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState<Partial<Utilisateur>>({});

    // Update user mutation
    const updateUserMutation = useMutation({
        mutationFn: async (updatedData: Partial<Utilisateur>) => {
            if (!user?.idUtilisateur) throw new Error('User ID not found');
            return UtilisateurService.updateUser(user.idUtilisateur, updatedData);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user'] });
            setIsEditing(false);
        },
        onError: (error) => {
            console.error('Failed to update profile:', error);
            alert('Failed to update profile. Please try again.');
        }
    });

    const handleSave = () => {
        if (formData && Object.keys(formData).length > 0) {
            updateUserMutation.mutate(formData);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        setFormData({});
    };

    const fields = [
        { label: "First Name", key: "prenomUtilisateur", icon: User },
        { label: "Last Name", key: "nomUtilisateur", icon: User },
        { label: "Email", key: "email", icon: Mail, readOnly: true },
        { label: "Phone", key: "numTelephone", icon: Phone },
        { label: "Country", key: "country", icon: Globe },
    ];

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className={styles.container}>
                <div className="text-center py-12">
                    <h2 className="text-xl font-semibold text-gray-900">No user data found</h2>
                    <p className="text-gray-600 mt-2">Please log in to view your profile</p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            {/* Header */}
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Profile</h1>
                    <p className={styles.subtitle}>Manage your personal information</p>
                </div>
                {!isEditing && (
                    <button
                        onClick={() => {
                            setIsEditing(true);
                            setFormData(user);
                        }}
                        className={styles.editBtn}
                        disabled={updateUserMutation.isPending}
                    >
                        <Edit size={16} />
                        Edit
                    </button>
                )}
            </div>

            {/* Status Badge */}
            <div className={styles.status}>
                <div className={`${styles.badge} ${user.isVerified ? styles.verified : ''}`}>
                    <Shield size={14} className="inline mr-1" />
                    {user.isVerified ? 'Verified' : 'Not Verified'}
                </div>
                <span className={`${styles.badge} ${styles.type}`}>
                    {user.typeUtilisateur || 'CLIENT'}
                </span>
            </div>

            {/* Profile Form */}
            <div className={styles.card}>
                <div className="space-y-4">
                    {fields.map(({ label, key, icon: Icon, readOnly }) => (
                        <div key={key} className={styles.field}>
                            <Icon className={styles.icon} size={20} />
                            <div className={styles.content}>
                                <div className={styles.label}>{label}</div>
                                {isEditing ? (
                                    <input
                                        name={key}
                                        value={formData[key as keyof Utilisateur] || user[key as keyof Utilisateur] || ''}
                                        onChange={(e) => setFormData(prev => ({ ...prev, [key]: e.target.value }))}
                                        className={styles.input}
                                        readOnly={readOnly}
                                        disabled={readOnly || updateUserMutation.isPending}
                                    />
                                ) : (
                                    <p className={styles.value}>{user[key as keyof Utilisateur]}</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Action Buttons */}
                {isEditing && (
                    <div className={styles.actions}>
                        <button
                            onClick={handleCancel}
                            className={styles.actionBtn}
                            disabled={updateUserMutation.isPending}
                        >
                            <X size={16} />
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={updateUserMutation.isPending}
                            className={`${styles.actionBtn} ${styles.saveBtn}`}
                        >
                            {updateUserMutation.isPending ? (
                                <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <Save size={16} />
                                    Save Changes
                                </>
                            )}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;