import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { styled } from 'nativewind';
import { useRouter } from 'expo-router';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledScrollView = styled(ScrollView);

export default function ReposScreen() {
    const router = useRouter();

    return (
        <StyledSafeAreaView className="flex-1 bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
            {/* Header */}
            <StyledView className="flex-row items-center justify-between px-5 pt-4 mb-6">
                <StyledText className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Repositories</StyledText>
                <StyledTouchableOpacity
                    className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center active:bg-primary/20"
                    onPress={() => { }}
                >
                    <MaterialIcons name="add" size={24} color="#13ec13" />
                </StyledTouchableOpacity>
            </StyledView>

            {/* Repo List */}
            <StyledScrollView className="px-5 space-y-4">
                {/* Repo Item 1 */}
                <StyledTouchableOpacity
                    className="flex-row items-center gap-4 p-4 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 active:opacity-90"
                    onPress={() => { }}
                >
                    <StyledView className="w-12 h-12 flex items-center justify-center rounded-xl bg-yellow-500/20">
                        <MaterialIcons name="javascript" size={28} color="#eab308" />
                    </StyledView>
                    <StyledView className="flex-1">
                        <StyledText className="text-base font-bold text-slate-900 dark:text-slate-100">react-streak-tracker</StyledText>
                        <StyledText className="text-xs text-slate-500 mt-0.5">Last commit: 14 hours ago</StyledText>
                    </StyledView>
                    <StyledView className="items-end">
                        <StyledView className="flex-row items-center gap-1">
                            <MaterialIcons name="star" size={14} color="#fbbf24" />
                            <StyledText className="text-xs text-slate-400 font-medium">1.2k</StyledText>
                        </StyledView>
                    </StyledView>
                </StyledTouchableOpacity>

                {/* Repo Item 2 */}
                <StyledTouchableOpacity
                    className="flex-row items-center gap-4 p-4 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 active:opacity-90"
                    onPress={() => { }}
                >
                    <StyledView className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-500/20">
                        <MaterialIcons name="data-object" size={28} color="#3b82f6" />
                    </StyledView>
                    <StyledView className="flex-1">
                        <StyledText className="text-base font-bold text-slate-900 dark:text-slate-100">api-gateway-v2</StyledText>
                        <StyledText className="text-xs text-slate-500 mt-0.5">Last commit: 2 days ago</StyledText>
                    </StyledView>
                    <StyledView className="items-end">
                        <StyledView className="flex-row items-center gap-1">
                            <MaterialIcons name="star" size={14} color="#fbbf24" />
                            <StyledText className="text-xs text-slate-400 font-medium">482</StyledText>
                        </StyledView>
                    </StyledView>
                </StyledTouchableOpacity>

                {/* Repo Item 3 */}
                <StyledTouchableOpacity
                    className="flex-row items-center gap-4 p-4 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 active:opacity-90"
                    onPress={() => { }}
                >
                    <StyledView className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-500/20">
                        <MaterialIcons name="architecture" size={28} color="#a855f7" />
                    </StyledView>
                    <StyledView className="flex-1">
                        <StyledText className="text-base font-bold text-slate-900 dark:text-slate-100">design-system-core</StyledText>
                        <StyledText className="text-xs text-slate-500 mt-0.5">Last commit: 3 days ago</StyledText>
                    </StyledView>
                    <StyledView className="items-end">
                        <StyledView className="flex-row items-center gap-1">
                            <MaterialIcons name="star" size={14} color="#fbbf24" />
                            <StyledText className="text-xs text-slate-400 font-medium">95</StyledText>
                        </StyledView>
                    </StyledView>
                </StyledTouchableOpacity>
            </StyledScrollView>
        </StyledSafeAreaView>
    );
}
