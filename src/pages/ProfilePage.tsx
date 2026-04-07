import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFriggo } from '@/contexts/FriggoContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { ArrowLeft, Camera, Loader2, User, Home, Users, Refrigerator } from 'lucide-react';
import { toast } from 'sonner';
import { PageTransition } from '@/components/PageTransition';

export default function ProfilePage() {
    const navigate = useNavigate();
    const { onboardingData, updateProfile } = useFriggo();
    const { language } = useLanguage();
    const { user } = useAuth();

    const [name, setName] = useState('');
    const [residents, setResidents] = useState('1');
    const [homeType, setHomeType] = useState<'apartment' | 'house'>('house');
    const [fridgeType, setFridgeType] = useState<'regular' | 'smart'>('regular');
    const [fridgeBrand, setFridgeBrand] = useState('');
    const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined);
    const [isUploading, setIsUploading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (onboardingData) {
            setName(onboardingData.name || '');
            setResidents(onboardingData.residents?.toString() || '1');
            setHomeType(onboardingData.homeType || 'house');
            setFridgeType(onboardingData.fridgeType || 'regular');
            setFridgeBrand(onboardingData.fridgeBrand || '');
            setAvatarUrl(onboardingData.avatarUrl);
        }
    }, [onboardingData]);

    const labels = {
        'pt-BR': {
            title: 'Editar Perfil',
            name: 'Seu Nome',
            residents: 'Número de Residentes',
            homeType: 'Tipo de Residência',
            house: 'Casa',
            apartment: 'Apartamento',
            fridgeType: 'Tipo de Geladeira',
            regular: 'Convencional',
            smart: 'Smart (Conectada)',
            fridgeBrand: 'Marca da Geladeira',
            save: 'Salvar Alterações',
            uploading: 'Enviando...',
            saving: 'Salvando...',
            success: 'Perfil atualizado!',
            error: 'Erro ao salvar perfil',
        },
        'en': {
            title: 'Edit Profile',
            name: 'Your Name',
            residents: 'Number of Residents',
            homeType: 'Residence Type',
            house: 'House',
            apartment: 'Apartment',
            fridgeType: 'Fridge Type',
            regular: 'Regular',
            smart: 'Smart (Connected)',
            fridgeBrand: 'Fridge Brand',
            save: 'Save Changes',
            uploading: 'Uploading...',
            saving: 'Saving...',
            success: 'Profile updated!',
            error: 'Error saving profile',
        },
        'es': {
            title: 'Editar Perfil',
            name: 'Tu Nombre',
            residents: 'Número de Residentes',
            homeType: 'Tipo de Residencia',
            house: 'Casa',
            apartment: 'Apartamento',
            fridgeType: 'Tipo de Refrigerador',
            regular: 'Convencional',
            smart: 'Smart (Conectado)',
            fridgeBrand: 'Marca del Refrigerador',
            save: 'Guardar Cambios',
            uploading: 'Subiendo...',
            saving: 'Guardando...',
            success: '¡Perfil actualizado!',
            error: 'Error al guardar perfil',
        },
    };

    const l = labels[language];

    const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !user) return;

        setIsUploading(true);
        try {
            const fileExt = file.name.split('.').pop();
            const filePath = `${user.id}/${Math.random()}.${fileExt}`;

            const { error: uploadError } = await supabase.storage
                .from('avatars')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('avatars')
                .getPublicUrl(filePath);

            setAvatarUrl(publicUrl);
            toast.success(language === 'pt-BR' ? 'Foto enviada!' : 'Photo uploaded!');
        } catch (error) {
            console.error('Error uploading avatar:', error);
            toast.error(language === 'pt-BR' ? 'Erro ao enviar foto' : 'Error uploading photo');
        } finally {
            setIsUploading(false);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await updateProfile({
                name,
                residents: parseInt(residents),
                homeType,
                fridgeType,
                fridgeBrand: fridgeType === 'smart' ? fridgeBrand : '',
                avatarUrl,
            });
            toast.success(l.success);
            navigate(-1);
        } catch (error) {
            console.error('Error saving profile:', error);
            toast.error(l.error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <PageTransition direction="left" className="min-h-screen bg-background pb-20">
            <header className="sticky top-0 z-50 flex items-center gap-3 bg-background/80 px-4 py-4 backdrop-blur-md">
                <button
                    onClick={() => navigate(-1)}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-foreground hover:bg-muted active:scale-95 transition-all"
                >
                    <ArrowLeft className="h-5 w-5" />
                </button>
                <h1 className="text-lg font-bold text-foreground">{l.title}</h1>
            </header>

            <main className="mx-auto max-w-lg px-6 py-6 space-y-8">
                <div className="flex flex-col items-center gap-4">
                    <div className="relative group">
                        <Avatar className="h-24 w-24 border-2 border-primary/20">
                            <AvatarImage src={avatarUrl} />
                            <AvatarFallback className="bg-primary/5 text-primary text-2xl uppercase">
                                {name?.substring(0, 2) || user?.email?.substring(0, 2)}
                            </AvatarFallback>
                        </Avatar>
                        <label className="absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-105 transition-transform">
                            {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
                            <input type="file" className="hidden" accept="image/*" onChange={handleAvatarUpload} disabled={isUploading} />
                        </label>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label className="flex items-center gap-2 text-sm font-semibold">
                            <User className="h-4 w-4 text-primary" /> {l.name}
                        </Label>
                        <Input value={name} onChange={(e) => setName(e.target.value)} className="h-12 bg-muted/30" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label className="flex items-center gap-2 text-sm font-semibold">
                                <Users className="h-4 w-4 text-primary" /> {l.residents}
                            </Label>
                            <Select value={residents} onValueChange={setResidents}>
                                <SelectTrigger className="h-12 bg-muted/30">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                        <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label className="flex items-center gap-2 text-sm font-semibold">
                                <Home className="h-4 w-4 text-primary" /> {l.homeType}
                            </Label>
                            <Select value={homeType} onValueChange={(v: 'apartment' | 'house') => setHomeType(v)}>
                                <SelectTrigger className="h-12 bg-muted/30">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="house">{l.house}</SelectItem>
                                    <SelectItem value="apartment">{l.apartment}</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="flex items-center gap-2 text-sm font-semibold">
                            <Refrigerator className="h-4 w-4 text-primary" /> {l.fridgeType}
                        </Label>
                        <Select value={fridgeType} onValueChange={(v: 'regular' | 'smart') => setFridgeType(v)}>
                            <SelectTrigger className="h-12 bg-muted/30">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="regular">{l.regular}</SelectItem>
                                <SelectItem value="smart">{l.smart}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {fridgeType === 'smart' && (
                        <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                            <Label className="text-sm font-semibold">{l.fridgeBrand}</Label>
                            <Input value={fridgeBrand} onChange={(e) => setFridgeBrand(e.target.value)} className="h-12 bg-muted/30" placeholder="Ex: Samsung, LG..." />
                        </div>
                    )}
                </div>

                <Button onClick={handleSave} className="w-full h-14 text-lg font-bold shadow-lg" disabled={isSaving || isUploading}>
                    {isSaving ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                    {l.save}
                </Button>
            </main>
        </PageTransition>
    );
}
