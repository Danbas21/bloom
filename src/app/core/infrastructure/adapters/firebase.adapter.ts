// import { Injectable, inject } from '@angular/core';
// import { Observable, from, map, catchError, throwError } from 'rxjs';
// import { 
//   Firestore, 
//   collection, 
//   addDoc, 
//   getDocs, 
//   doc, 
//   getDoc, 
//   updateDoc,
//   query,
//   orderBy,
//   Timestamp 
// } from '@angular/fire/firestore';
// import { ContactRepository } from '@core/domain';
// import { ContactEntity, ContactFormData, ContactStatus } from '@core/domain';
// import { FirebaseConfig } from '../config';

// @Injectable({
//   providedIn: 'root'
// })
// export class FirebaseAdapter extends ContactRepository {
//   private readonly firestore = inject(Firestore);
//   private readonly config = inject(FirebaseConfig);

//   submitContact(contactData: ContactFormData): Observable<ContactEntity> {
//     const contactsCollection = collection(this.firestore, this.config.collections.CONTACTS);
    
//     const contactDoc = {
//       ...contactData,
//       createdAt: Timestamp.now(),
//       status: ContactStatus.PENDING
//     };

//     return from(addDoc(contactsCollection, contactDoc)).pipe(
//       map(docRef => ({
//         id: docRef.id,
//         ...contactData,
//         createdAt: new Date(),
//         status: ContactStatus.PENDING
//       })),
//       catchError(error => {
//         console.error('Error submitting contact to Firebase:', error);
//         return throwError(() => new Error('Error al guardar el contacto'));
//       })
//     );
//   }

//   getContacts(): Observable<ContactEntity[]> {
//     const contactsCollection = collection(this.firestore, this.config.collections.CONTACTS);
//     const contactsQuery = query(contactsCollection, orderBy('createdAt', 'desc'));

//     return from(getDocs(contactsQuery)).pipe(
//       map(snapshot => 
//         snapshot.docs.map(doc => ({
//           id: doc.id,
//           ...doc.data(),
//           createdAt: doc.data()['createdAt']?.toDate() || new Date()
//         } as ContactEntity))
//       ),
//       catchError(error => {
//         console.error('Error getting contacts from Firebase:', error);
//         return throwError(() => new Error('Error al obtener los contactos'));
//       })
//     );
//   }

//   getContactById(id: string): Observable<ContactEntity | null> {
//     const contactDoc = doc(this.firestore, this.config.collections.CONTACTS, id);

//     return from(getDoc(contactDoc)).pipe(
//       map(docSnapshot => {
//         if (docSnapshot.exists()) {
//           const data = docSnapshot.data();
//           return {
//             id: docSnapshot.id,
//             ...data,
//             createdAt: data['createdAt']?.toDate() || new Date()
//           } as ContactEntity;
//         }
//         return null;
//       }),
//       catchError(error => {
//         console.error('Error getting contact by ID from Firebase:', error);
//         return throwError(() => new Error('Error al obtener el contacto'));
//       })
//     );
//   }

//   updateContactStatus(id: string, status: string): Observable<boolean> {
//     const contactDoc = doc(this.firestore, this.config.collections.CONTACTS, id);

//     return from(updateDoc(contactDoc, { status })).pipe(
//       map(() => true),
//       catchError(error => {
//         console.error('Error updating contact status in Firebase:', error);
//         return throwError(() => new Error('Error al actualizar el estado del contacto'));
//       })
//     );
//   }
// }