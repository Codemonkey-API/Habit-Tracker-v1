import AsyncStorage from '@react-native-async-storage/async-storage';
import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import { shareAsync } from 'expo-sharing';
import { Alert } from 'react-native';

export const useBackup = () => {
  const exportData = async () => {
    try {
      const allHabits = await AsyncStorage.getItem('habits');

      if (!allHabits || allHabits === '[]') {
        Alert.alert("No Data", "You don't have any habits to backup yet!");
        return;
      }

      const timestamp = Date.now();
      const filename = `habit_grind_backup_${timestamp}.json`;
      
      // Create file in cache directory
      const file = new File(Paths.cache, filename);
      await file.write(allHabits);

      // Share the file
      await shareAsync(file.uri, {
        mimeType: 'application/json',
        dialogTitle: 'Export your Habit Data',
      });
      
      // Clean up temp file after sharing
      setTimeout(() => {
        try {
          file.delete();
        } catch (err) {
          // Silently ignore cleanup errors
        }
      }, 1000);
    } catch (error) {
      console.error("Backup Error:", error);
      Alert.alert("Backup Failed", "An error occurred during export.");
    }
  };

  const importData = async (onSuccess: () => void) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: 'application/json' });
      if (result.canceled) return;

      const fileUri = result.assets?.[0]?.uri;
      if (!fileUri) {
        Alert.alert("Error", "Could not get file from picker.");
        return;
      }

      const importedFile = new File(fileUri);
      const fileContent = await importedFile.text();

      // Validate JSON before saving
      try {
        JSON.parse(fileContent);
      } catch {
        Alert.alert("Import Failed", "Invalid JSON file format.");
        return;
      }

      await AsyncStorage.setItem('habits', fileContent);
      Alert.alert("Success", "Habits imported successfully!");
      onSuccess();
    } catch (error) {
      console.error("Import Error:", error);
      Alert.alert("Import Failed", "Could not read file.");
    }
  };

  return { exportData, importData };
};
