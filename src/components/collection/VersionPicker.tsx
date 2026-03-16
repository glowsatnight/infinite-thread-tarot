import { Modal, View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { X } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import { CollectedCard } from '../../types/collection';

interface VersionPickerProps {
  visible: boolean;
  cardName: string;
  versions: CollectedCard[];
  selectedId?: string;
  onSelect: (collectionId: string, imageUrl: string) => void;
  onClose: () => void;
}

export default function VersionPicker({
  visible,
  cardName,
  versions,
  selectedId,
  onSelect,
  onClose,
}: VersionPickerProps) {
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <View
          className="rounded-t-3xl"
          style={{ backgroundColor: COLORS.parchment, maxHeight: '60%' }}
        >
          <View
            className="flex-row items-center justify-between px-6 pt-6 pb-4 border-b"
            style={{ borderBottomColor: COLORS.divider }}
          >
            <Text className="text-xl font-bold flex-1" style={{ color: COLORS.forest }}>
              Choose Version
            </Text>
            <TouchableOpacity onPress={onClose}>
              <X size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <Text className="px-6 py-2 text-sm" style={{ color: COLORS.textSecondary }}>
            {cardName}
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="px-6 py-4"
            contentContainerStyle={{ gap: 16 }}
          >
            {versions.map((version) => {
              const isSelected = version.id === selectedId;
              return (
                <TouchableOpacity
                  key={version.id}
                  className="rounded-lg overflow-hidden"
                  style={{
                    width: 140,
                    aspectRatio: 0.58,
                    borderWidth: isSelected ? 3 : 1,
                    borderColor: isSelected ? COLORS.gold : COLORS.border,
                  }}
                  onPress={() => {
                    onSelect(version.id, version.imageUrl);
                    onClose();
                  }}
                  activeOpacity={0.7}
                >
                  <Image
                    source={{ uri: version.imageUrl }}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                  />
                  {isSelected && (
                    <View
                      className="absolute top-2 right-2 w-6 h-6 rounded-full items-center justify-center"
                      style={{ backgroundColor: COLORS.gold }}
                    >
                      <Text style={{ color: COLORS.textInverse, fontSize: 14 }}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View className="px-6 pb-6">
            <TouchableOpacity
              className="py-4 rounded-lg"
              style={{ backgroundColor: COLORS.forest }}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <Text className="text-center font-bold" style={{ color: COLORS.textInverse }}>
                Done
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
